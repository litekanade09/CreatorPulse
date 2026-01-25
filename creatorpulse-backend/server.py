import hashlib
import os
import secrets
from datetime import datetime, timedelta, timezone
from contextlib import asynccontextmanager

import psycopg2
import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Response, Request
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()


DATABASE_URL = os.getenv("DATABASE_URL")
SESSION_COOKIE_NAME = os.getenv("SESSION_COOKIE_NAME", "cp_session")
SESSION_TTL_DAYS = int(os.getenv("SESSION_TTL_DAYS", "7"))


def _utcnow():
    return datetime.now(timezone.utc)


def _connect():
    if not DATABASE_URL:
        raise RuntimeError("DATABASE_URL is not set")
    return psycopg2.connect(DATABASE_URL)


def _ensure_schema():
    conn = _connect()
    try:
        conn.autocommit = True
        with conn.cursor() as cursor:
            cursor.execute(
                """
                CREATE TABLE IF NOT EXISTS app_users (
                  id SERIAL PRIMARY KEY,
                  email TEXT NOT NULL UNIQUE,
                  password_hash TEXT,
                  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                """
            )
            cursor.execute(
                """
                CREATE TABLE IF NOT EXISTS app_sessions (
                  session_token TEXT PRIMARY KEY,
                  user_id INTEGER NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
                  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                  expires_at TIMESTAMPTZ NOT NULL
                );
                """
            )
            cursor.execute(
                "CREATE INDEX IF NOT EXISTS app_sessions_user_id_idx ON app_sessions(user_id);"
            )
            cursor.execute(
                "CREATE INDEX IF NOT EXISTS app_sessions_expires_at_idx ON app_sessions(expires_at);"
            )
    finally:
        conn.close()


def _hash_password(password: str) -> str:
    if not password or len(password) < 8:
        raise ValueError("Password must be at least 8 characters")
    salt = secrets.token_bytes(16)
    iterations = 210_000
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, iterations)
    return f"pbkdf2_sha256${iterations}${salt.hex()}${digest.hex()}"


def _verify_password(password: str, stored: str) -> bool:
    try:
        algo, iterations_str, salt_hex, digest_hex = stored.split("$", 3)
        if algo != "pbkdf2_sha256":
            return False
        iterations = int(iterations_str)
        salt = bytes.fromhex(salt_hex)
        expected = bytes.fromhex(digest_hex)
        actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, iterations)
        return secrets.compare_digest(actual, expected)
    except Exception:
        return False


def _create_session(user_id: int) -> tuple[str, datetime]:
    session_token = secrets.token_urlsafe(48)
    expires_at = _utcnow() + timedelta(days=SESSION_TTL_DAYS)
    conn = _connect()
    try:
        with conn:
            with conn.cursor() as cursor:
                cursor.execute(
                    """
                    INSERT INTO app_sessions (session_token, user_id, expires_at)
                    VALUES (%s, %s, %s)
                    """,
                    (session_token, user_id, expires_at),
                )
    finally:
        conn.close()
    return session_token, expires_at


def _clear_expired_sessions():
    conn = _connect()
    try:
        with conn:
            with conn.cursor() as cursor:
                cursor.execute("DELETE FROM app_sessions WHERE expires_at <= NOW()")
    finally:
        conn.close()


def _get_user_from_request(request: Request):
    token = request.cookies.get(SESSION_COOKIE_NAME)
    if not token:
        return None

    conn = _connect()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                """
                SELECT u.id, u.email
                FROM app_sessions s
                JOIN app_users u ON u.id = s.user_id
                WHERE s.session_token = %s AND s.expires_at > NOW()
                """,
                (token,),
            )
            row = cursor.fetchone()
            if not row:
                return None
            return {"id": row[0], "email": row[1]}
    finally:
        conn.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    _ensure_schema()
    _clear_expired_sessions()
    yield
    # Shutdown (if needed, add cleanup code here)


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"ok": True}


@app.get("/api/auth/me")
def me(request: Request):
    user = _get_user_from_request(request)
    if not user:
        return {"user": None}
    return {"user": user}


@app.post("/api/auth/register")
def register(payload: dict, response: Response):
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Invalid email")
    try:
        password_hash = _hash_password(password)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    conn = _connect()
    try:
        with conn:
            with conn.cursor() as cursor:
                cursor.execute("SELECT 1 FROM app_users WHERE email = %s", (email,))
                if cursor.fetchone():
                    raise HTTPException(status_code=409, detail="Email already registered")
                cursor.execute(
                    """
                    INSERT INTO app_users (email, password_hash)
                    VALUES (%s, %s)
                    RETURNING id
                    """,
                    (email, password_hash),
                )
                user_id = cursor.fetchone()[0]
    finally:
        conn.close()

    session_token, expires_at = _create_session(user_id)
    max_age = int((expires_at - _utcnow()).total_seconds())
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=session_token,
        httponly=True,
        samesite="lax",
        max_age=max_age,
        path="/",
    )
    return {"user": {"id": user_id, "email": email}}


@app.post("/api/auth/login")
def login(payload: dict, response: Response):
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""
    if not email or not password:
        raise HTTPException(status_code=400, detail="Email and password required")

    conn = _connect()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                "SELECT id, password_hash FROM app_users WHERE email = %s",
                (email,),
            )
            row = cursor.fetchone()
            if not row:
                raise HTTPException(status_code=401, detail="Invalid credentials")
            user_id, password_hash = row[0], row[1]
            if not _verify_password(password, password_hash):
                raise HTTPException(status_code=401, detail="Invalid credentials")
    finally:
        conn.close()

    session_token, expires_at = _create_session(user_id)
    max_age = int((expires_at - _utcnow()).total_seconds())
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=session_token,
        httponly=True,
        samesite="lax",
        max_age=max_age,
        path="/",
    )
    return {"user": {"id": user_id, "email": email}}


@app.post("/api/auth/logout")
def logout(request: Request, response: Response):
    token = request.cookies.get(SESSION_COOKIE_NAME)
    if token:
        conn = _connect()
        try:
            with conn:
                with conn.cursor() as cursor:
                    cursor.execute("DELETE FROM app_sessions WHERE session_token = %s", (token,))
        finally:
            conn.close()

    response.delete_cookie(key=SESSION_COOKIE_NAME, path="/")
    return {"ok": True}


@app.post("/api/auth/google")
def google_auth(payload: dict, response: Response):
    token = payload.get("access_token")
    if not token:
        raise HTTPException(status_code=400, detail="Token required")

    try:
        # Verify access token by calling Google UserInfo API
        resp = requests.get(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            headers={"Authorization": f"Bearer {token}"}
        )
        resp.raise_for_status()
        user_info = resp.json()
        
        email = user_info.get("email")
        if not email:
             raise HTTPException(status_code=400, detail="Email not found in Google account")
        
        email = email.strip().lower()

    except Exception as e:
        print(f"Google Auth Error: {str(e)}")
        raise HTTPException(status_code=400, detail="Invalid Google token")

    conn = _connect()
    try:
        with conn:
            with conn.cursor() as cursor:
                # Check if user exists
                cursor.execute("SELECT id FROM app_users WHERE email = %s", (email,))
                row = cursor.fetchone()
                
                if row:
                    user_id = row[0]
                else:
                    # Create new user with no password (None instead of NULL string)
                    cursor.execute(
                        """
                        INSERT INTO app_users (email, password_hash)
                        VALUES (%s, %s)
                        RETURNING id
                        """,
                        (email, None),
                    )
                    user_id = cursor.fetchone()[0]
    finally:
        conn.close()

    session_token, expires_at = _create_session(user_id)
    max_age = int((expires_at - _utcnow()).total_seconds())
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=session_token,
        httponly=True,
        samesite="lax",
        max_age=max_age,
        path="/",
    )
    return {"user": {"id": user_id, "email": email}}