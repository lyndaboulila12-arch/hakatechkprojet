import { NavLink } from 'react-router-dom'

const items = [
  { id: 'dashboard', label: 'Tableau de bord', path: '/dashboard' },
  { id: 'client', label: 'Espace client', path: '/client' },
  { id: 'whatsapp', label: 'WhatsApp', path: '/whatsapp' },
  { id: 'telephone', label: 'Téléphone', path: '/telephone' },
  { id: 'settings', label: 'Paramètres', path: '/settings' },
]

function Sidebar() {
  return (
    <aside className="app-sidebar">
      <nav>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? 'nav-button active' : 'nav-button'
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
