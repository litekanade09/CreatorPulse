import os
import requests
import psycopg2
from dotenv import load_dotenv
from datetime import date

load_dotenv()

# --- Database Credentials ---
DB_URL = os.getenv("DATABASE_URL")

# --- TWITTER FETCHING FUNCTION ---
def fetch_twitter_metrics(username, bearer_token):
    """Fetches public metrics for a given Twitter username."""
    url = f"https://api.twitter.com/2/users/by/username/{username}"
    params = {"user.fields": "public_metrics"}
    headers = {"Authorization": f"Bearer {bearer_token}"}

    try:
        response = requests.get(url, headers=headers, params=params)
        response.raise_for_status()
        data = response.json()

        if 'data' in data and 'public_metrics' in data['data']:
            metrics = data['data']['public_metrics']
            return {
                "followers_count": metrics.get("followers_count", 0),
                "posts_count": metrics.get("tweet_count", 0),
            }
        else:
            print(f"Error: Could not find Twitter data for @{username}.")
            return None
    except requests.exceptions.RequestException as e:
        print(f"Twitter API request failed for @{username}: {e}")
        return None

# --- INSTAGRAM FETCHING FUNCTION ---
def fetch_instagram_metrics(insta_id, access_token):
    """Fetches metrics for an Instagram Business Account."""
    # Meta Graph API version 21.0
    url = f"https://graph.facebook.com/v21.0/{insta_id}"
    params = {
        "fields": "followers_count,media_count",
        "access_token": access_token
    }

    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        data = response.json()
        
        return {
            "followers_count": data.get("followers_count", 0),
            "posts_count": data.get("media_count", 0)
        }
    except requests.exceptions.RequestException as e:
        print(f"Instagram API request failed for ID {insta_id}: {e}")
        return None

# --- YOUTUBE FETCHING FUNCTION ---
def fetch_youtube_metrics(channel_id, api_key):
    """Fetches subscriber count and total views for a YouTube channel."""
    
    url = "https://www.googleapis.com/youtube/v3/channels"
    params = {
        "part": "statistics",
        "id": channel_id,
        "key": api_key
    }

    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        data = response.json()

        if "items" in data and len(data["items"]) > 0:
            stats = data["items"][0]["statistics"]
            return {
                "followers_count": int(stats.get("subscriberCount", 0)),
                "posts_count": int(stats.get("videoCount", 0)) # Number of videos
            }
        else:
            print(f"Error: Channel {channel_id} not found.")
            return None
    except requests.exceptions.RequestException as e:
        print(f"YouTube API request failed: {e}")
        return None

# --- DATABASE INSERTION FUNCTION ---
def insert_daily_stats(client_id, platform, data):
    """Inserts the fetched data into the daily_stats table."""
    conn = None
    try:
        conn = psycopg2.connect(DB_URL)
        cursor = conn.cursor()

        insert_query = """
        INSERT INTO daily_stats (client_id, platform, date_recorded, followers_count, posts_count)
        VALUES (%s, %s, %s, %s, %s)
        ON CONFLICT (client_id, platform, date_recorded) DO UPDATE
        SET followers_count = EXCLUDED.followers_count,
            posts_count = EXCLUDED.posts_count,
            created_at = CURRENT_TIMESTAMP;
        """

        cursor.execute(insert_query, (
            client_id,
            platform,
            date.today(),
            data["followers_count"],
            data["posts_count"]
        ))

        conn.commit()
        print(f"✅ Data for {client_id} on {platform} saved successfully.")
        cursor.close()
    except Exception as e:
        print(f"❌ Database Insertion Failed: {e}")
    finally:
        if conn:
            conn.close()

# --- CLIENT RETRIEVAL ---
def get_active_clients(cursor):
    """Fetches all active clients from the DB."""
    cursor.execute("SELECT client_id, platform, platform_handle, access_token FROM client_accounts WHERE is_active = TRUE;")
    return cursor.fetchall()

# --- MAIN RUN ---
def main_run():
    """Orchestrates the fetching process for all platforms."""
    conn = None
    try:
        conn = psycopg2.connect(DB_URL)
        cursor = conn.cursor()

        clients_to_process = get_active_clients(cursor)
        print(f"Found {len(clients_to_process)} active clients to process.")

        for client_id, platform, platform_handle, access_token in clients_to_process:
            print(f"\n--- Processing {client_id} ({platform}) ---")

            metrics = None
            if platform == 'twitter':
                metrics = fetch_twitter_metrics(platform_handle, access_token)
            elif platform == 'instagram':
                metrics = fetch_instagram_metrics(platform_handle, access_token)
            elif platform == 'youtube':
                metrics = fetch_youtube_metrics(platform_handle, access_token)

            if metrics:
                insert_daily_stats(client_id, platform, metrics)
                
                # Update last_fetched time
                cursor.execute("UPDATE client_accounts SET last_fetched = CURRENT_TIMESTAMP WHERE client_id = %s;", (client_id,))
                conn.commit()

        cursor.close()
    except Exception as e:
        print(f"❌ Automation run failed: {e}")
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    main_run()