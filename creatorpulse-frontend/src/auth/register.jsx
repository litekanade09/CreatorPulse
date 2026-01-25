import { useState } from 'react'
import registerImage from '../assets/vector1.png'
// REMOVE THIS LINE: import { useGoogleLogin } from '@react-oauth/google'

function Register({ onSuccess, onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async () => {
    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.detail || 'Registration failed')
        return
      }

      onSuccess?.(data.user)
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // REPLACE the handleGoogleLogin function with this:
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log('Google login success:', tokenResponse)
      try {
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ access_token: tokenResponse.access_token }),
        })

        const data = await res.json()
        if (!res.ok) {
          console.error('Backend Google auth failed:', data)
          setError(data?.detail || 'Google login failed')
          return
        }

        onSuccess?.(data.user)
      } catch (err) {
        console.error('Google login error:', err)
        setError('An error occurred during Google login.')
      }
    },
    onError: (err) => {
      console.error('Google login widget error:', err)
      setError('Google login failed')
    },
  })

  // ... rest of your component stays the same

  return (
    <div className="min-h-screen p-2 bg-gradient-to-br ">
      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-in {
          animation: slideInRight 0.6s ease-out;
        }
        .animate-fade {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>

      <div className="max-w-8xl w-full mx-auto bg-[#F9FF9F] min-h-[650px] rounded-[3rem] border-2 border-gray-300 shadow-2xl p-8 flex gap-8">

        {/* Left Side - Illustration */}
        <div className="flex-1 flex items-center justify-center bg-gradient-to-br rounded-3xl p-8">
          <div className="text-center space-y-6">
            <img
              src={registerImage}
              alt="Registration"
              className="w-full max-w-xl h-130 mx-auto object-contain"
            />


          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex flex-col justify-center animate-slide-in">
          <div className="max-w-md mx-auto w-full space-y-6">

            {/* Header */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-10 h-10 bg-black rounded-full"></div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Brand Name</h2>
                  <p className="text-sm text-gray-500">Tag line</p>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-800">Create Account</h3>
            </div>



            {/* Divider */}


            {/* Form Fields */}
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
                className="w-full border-b-2 border-gray-300 bg-transparent py-2.5 px-1 outline-none focus:border-black transition-all duration-200 placeholder:text-black"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
                className="w-full border-b-2 border-gray-300 bg-transparent py-2.5 px-1 outline-none focus:border-black transition-all duration-200 placeholder:text-black"
              />

              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
                className="w-full border-b-2 border-gray-300 bg-transparent py-2.5 px-1 outline-none focus:border-black transition-all duration-200 placeholder:text-black"
              />

              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 py-2 px-3 rounded-lg animate-fade">
                  {error}
                </div>
              )}

              <button
                onClick={onSubmit}
                disabled={submitting}
                className="w-full bg-[#4DD5D5] hover:bg-[#3BC5C5] text-black font-semibold py-3 rounded-xl transition-all duration-200 disabled:opacity-60 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
              >
                {submitting ? 'Creating Account...' : 'Create Account'}
              </button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate?.('login')}
                  className="text-[#2d5acc] font-semibold hover:underline transition-all duration-200"
                >
                  Login here
                </button>
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[#F9FF9F] text-black">OR</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => handleGoogleLogin()}
                className="flex-1 border-2 border-gray-300 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50 hover:scale-105 transition-all duration-200"
              >
                Sign in with Google
              </button>
              <button
                onClick={() => alert('Facebook login not implemented yet')}
                className="flex-1 border-2 border-gray-300 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50 hover:scale-105 transition-all duration-200"
              >
                Login with Facebook
              </button>
            </div>
            {/* Footer Links */}
            <div className="text-center text-xs text-gray-500 space-x-2">
              <button className="hover:underline transition-colors duration-200">Privacy</button>
              <span>|</span>
              <button className="hover:underline transition-colors duration-200">Terms & Conditions</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register