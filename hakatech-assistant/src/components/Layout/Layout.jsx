import { useContext } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import Notification from '../Common/Notification'
import { AppContext } from '../../context/AppContext'

function Layout({ children }) {
  const { notification } = useContext(AppContext)

  return (
    <div className="app-shell">
      <Header />
      <div className="layout-grid">
        <Sidebar />
        <main className="page-content">
          {notification && <Notification message={notification} />}
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
