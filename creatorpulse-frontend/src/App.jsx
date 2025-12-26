import { useEffect, useState } from 'react'
import Navigation from './portfolio/navigation.jsx'
import Analytics from './portfolio/analytics.jsx'
import Updates from './work/updates.jsx'
import Posts from './posts/posts.jsx'


const getPageFromHash = () => {
  const hash = window.location.hash.replace('#', '')
  switch (hash) {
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

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleNavigate = (nextPage) => {
    window.location.hash = nextPage === 'portfolio' ? '' : nextPage
  }

  return (
    <>
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'portfolio' && <Analytics />}
      {currentPage === 'posts' && <Posts />}
      {currentPage === 'work' && <Updates />}


      
    </>
  )
}

export default App
