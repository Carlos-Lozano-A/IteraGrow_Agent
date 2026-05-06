import { Link } from 'react-router-dom'
import { useStore } from '../app/store'

export default function PhaseB() {
  const { promptMaestro } = useStore()

  return (
    <main className="ig-page">
      <div className="ig-wrap">
        <header className="ig-header">
          <p className="ig-kicker">ITERAGROW · PRODUCCIÓN</p>
          <h1>Fase B - Producción</h1>
          <p>Usa el Prompt Maestro generado en la Fase A</p>
        </header>

        <div className="ig-panel">
          <div className="ig-section purple">
            <h3>Prompt Maestro</h3>
            <pre>{promptMaestro || 'Aún no hay un Prompt Maestro generado. Completa primero la Fase A.'}</pre>
          </div>
          <div className="ig-actions">
            <Link to="/fase-a" className="ig-btn">Ir a Fase A</Link>
            <Link to="/" className="ig-btn-secondary">Volver al inicio</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
