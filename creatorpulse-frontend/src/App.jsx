import { useEffect, useState } from 'react'
import Navigation from './portfolio/navigation.jsx'
import Analytics from './portfolio/analytics.jsx'
import Updates from './work/updates.jsx'
import Posts from './posts/posts.jsx'
import Login from './auth/login.jsx'
import Register from './auth/register.jsx'


const getPageFromHash = () => {
  const hash = window.location.hash.replace('#', '')
  switch (hash) {
    case 'login':
      return 'login'
    case 'register':
      return 'register'
    case 'posts':
      return 'posts'
    
    case 'work':
      return 'work'
    default:
      return 'portfolio'
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash())
  const [user, setUser] = useState(null)
  const [authLoaded, setAuthLoaded] = useState(false)

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const loadMe = async () => {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'include' })
        const data = await res.json().catch(() => ({}))
        setUser(data.user || null)
      } finally {
        setAuthLoaded(true)
      }
    }
    loadMe()
  }, [])

  useEffect(() => {
    if (!authLoaded) return
    if (!user && currentPage !== 'login' && currentPage !== 'register') {
      window.location.hash = 'login'
      setCurrentPage('login')
    }
  }, [authLoaded, user, currentPage])

  const handleNavigate = (nextPage) => {
    if (!user && nextPage !== 'login' && nextPage !== 'register') {
      window.location.hash = 'login'
      setCurrentPage('login')
      return
    }
    window.location.hash = nextPage === 'portfolio' ? '' : nextPage
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    setUser(null)
    window.location.hash = 'login'
    setCurrentPage('login')
  }

  return (
    <>
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Navigation currentPage={currentPage} onNavigate={handleNavigate} user={user} onLogout={handleLogout} />
      )}

      {currentPage === 'login' && (
        <Login
          onSuccess={(u) => {
            setUser(u)
            window.location.hash = ''
            setCurrentPage('portfolio')
          }}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'register' && (
        <Register
          onSuccess={(u) => {
            setUser(u)
            window.location.hash = ''
            setCurrentPage('portfolio')
          }}
          onNavigate={handleNavigate}
        />
      )}
      {user && currentPage === 'portfolio' && <Analytics />}
      {user && currentPage === 'posts' && <Posts />}
      {user && currentPage === 'work' && <Updates />}


      
    </>
  )
}

export default App