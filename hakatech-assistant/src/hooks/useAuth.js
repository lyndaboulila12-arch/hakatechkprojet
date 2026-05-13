import { useEffect, useState } from 'react'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return { user, logout, isAuthenticated: !!user, loading }
}
