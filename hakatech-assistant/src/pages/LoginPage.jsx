import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('admin')
  const [error, setError] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()
    if (!email || !password) {
      setError('Veuillez remplir tous les champs.')
      return
    }
    setError('')
    localStorage.setItem('user', JSON.stringify({ email, role, timestamp: Date.now() }))
    navigate('/dashboard')
  }

  return (
    <div className="login-container">
      <div className="login-shell">
        <div className="login-box">
          <div className="login-header">
            <h1>HakaTech</h1>
            <p>Assistant automatisé</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="role">Rôle</label>
              <select id="role" value={role} onChange={(event) => setRole(event.target.value)}>
                <option value="admin">Administrateur</option>
                <option value="technician">Technicien</option>
                <option value="client">Client</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="admin@hakatech.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {error && <div className="form-error">{error}</div>}

            <button type="submit" className="login-button">
              Se connecter
            </button>
          </form>

          <div className="login-footer">
            <p>Identifiants de démonstration</p>
            <small>Admin: admin@hakatech.com</small>
            <small>Mot de passe: demo123</small>
          </div>
        </div>

        <div className="login-side">
          <div className="login-content">
            <h2>Bienvenue chez HakaTech</h2>
            <ul className="login-features">
              <li>✓ Suivi de réparation en temps réel</li>
              <li>✓ Chat WhatsApp automatisé</li>
              <li>✓ Répondeur téléphonique intelligent</li>
              <li>✓ Gestion complète des dossiers</li>
              <li>✓ Notifications automatiques</li>
              <li>✓ Tableau de bord intuitif</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
