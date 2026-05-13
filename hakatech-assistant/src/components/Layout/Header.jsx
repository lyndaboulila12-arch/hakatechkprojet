import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') || 'light'
    setTheme(storedTheme)
    document.body.classList.toggle('dark-mode', storedTheme === 'dark')
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem('theme', nextTheme)
    document.body.classList.toggle('dark-mode', nextTheme === 'dark')
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="app-header">
      <div>
        <p className="brand-name">HakaTech Assistant</p>
        <p className="brand-tagline">Assistant automatisé WhatsApp et téléphone pour la maintenance informatique.</p>
      </div>
      {user && (
        <div className="header-actions">
          <span className="user-badge">{user.role}</span>
          <button type="button" className="theme-button" onClick={toggleTheme}>
            {theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
          </button>
          <button type="button" className="logout-button" onClick={handleLogout}>
            Se déconnecter
          </button>
        </div>
      )}
    </header>
  )
}

export default Header
