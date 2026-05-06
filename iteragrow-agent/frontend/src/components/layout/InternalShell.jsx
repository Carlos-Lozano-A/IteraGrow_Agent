import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout } from '../../services/authService'

export default function InternalShell({ kicker, title, subtitle, children }) {
  const navigate = useNavigate()
  const user = getCurrentUser()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <main className="ig-page">
      <div className="ig-wide">
        <nav className="ig-internal-nav">
          <Link to="/dashboard" className="ig-brand">IteraGrow Agent</Link>
          <div className="ig-nav-links">
            <NavLink to="/seguimiento">Seguimiento</NavLink>
            <NavLink to="/operacion">Operacion</NavLink>
            <NavLink to="/onboarding">Link cliente</NavLink>
          </div>
          <div className="ig-user-box">
            <span>{user?.name}</span>
            <button className="ig-link-btn" onClick={handleLogout}>Salir</button>
          </div>
        </nav>

        <header className="ig-header">
          <p className="ig-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </header>

        {children}
      </div>
    </main>
  )
}
