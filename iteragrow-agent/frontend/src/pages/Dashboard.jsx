import { Link } from 'react-router-dom'
import InternalShell from '../components/layout/InternalShell'

export default function Dashboard() {
  return (
    <InternalShell
      kicker="ITERAGROW · SISTEMA"
      title="IteraGrow Agent"
      subtitle="Panel interno para gestionar clientes desde seguimiento hasta operacion"
    >
      <div className="ig-module-grid">
        <Link to="/seguimiento" className="ig-module-card">
          <span>Modulo</span>
          <strong>Seguimiento</strong>
          <p>Clientes registrados, diagnostico generado y estado comercial antes de aceptar.</p>
        </Link>

        <Link to="/operacion" className="ig-module-card">
          <span>Modulo</span>
          <strong>Operacion</strong>
          <p>Clientes que aceptaron trabajar con IteraGrow y pasan a produccion.</p>
        </Link>

        <Link to="/onboarding" className="ig-module-card">
          <span>Link publico</span>
          <strong>Formulario cliente</strong>
          <p>Ruta que se comparte al cliente para que diligencie su informacion.</p>
        </Link>
      </div>
    </InternalShell>
  )
}
