import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import platformImage from '../assets/iteragrow-platform.png'
import { login } from '../services/authService'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'admin@iteragrow.test', password: 'IteraGrow123' })
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    try {
      login(form)
      navigate('/seguimiento')
    } catch (loginError) {
      setError(loginError.message)
    }
  }

  return (
    <main className="ig-login-page">
      <section className="ig-login-shell">
        <div className="ig-login-visual">
          <img src={platformImage} alt="IteraGrow growth intelligence platform" />
          <div className="ig-login-visual-overlay">
            <p className="ig-login-eyebrow">ITERAGROW OPERATING SYSTEM</p>
            <h1>Growth intelligence para seguimiento y operación comercial.</h1>
            <div className="ig-login-metrics">
              <div>
                <span>01</span>
                <strong>Diagnóstico</strong>
              </div>
              <div>
                <span>02</span>
                <strong>Seguimiento</strong>
              </div>
              <div>
                <span>03</span>
                <strong>Operación</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="ig-login-panel">
          <div className="ig-login-brand">
            <span>IteraGrow Agent</span>
            <strong>Acceso interno</strong>
            <p>Ingresa para gestionar clientes, fases y módulos operativos.</p>
          </div>

          <form className="ig-login-form" onSubmit={handleSubmit}>
            <label className="ig-field">
              <span>Email corporativo</span>
              <input
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                type="email"
                autoComplete="email"
              />
            </label>
            <label className="ig-field">
              <span>Contraseña</span>
              <input
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                type="password"
                autoComplete="current-password"
              />
            </label>
            {error && <p className="ig-error">{error}</p>}
            <button className="ig-btn ig-login-submit" type="submit">Ingresar al panel</button>
          </form>

          <div className="ig-login-foot">
            <div>
              <span>Usuario demo</span>
              <strong>admin@iteragrow.test</strong>
            </div>
            <div>
              <span>Clave demo</span>
              <strong>IteraGrow123</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
