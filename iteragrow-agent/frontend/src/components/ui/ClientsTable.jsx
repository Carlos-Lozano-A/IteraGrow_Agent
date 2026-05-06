import { Link } from 'react-router-dom'

export default function ClientsTable({ clients, emptyTitle, emptyText }) {
  return (
    <section className="ig-table-card">
      <div className="ig-table-head">
        <span>Cliente</span>
        <span>Estado</span>
        <span>Fase A</span>
        <span>Fase B</span>
        <span></span>
      </div>

      {clients.length === 0 ? (
        <div className="ig-empty">
          <strong>{emptyTitle}</strong>
          <span>{emptyText}</span>
        </div>
      ) : (
        clients.map((client) => (
          <div className="ig-table-row" key={client.id}>
            <div>
              <strong>{client.client.businessName || 'Sin nombre'}</strong>
              <span>{client.client.contactName || '-'} · {client.client.email || '-'}</span>
            </div>
            <StatusBadge status={client.status} />
            <StatusBadge status={client.phases.phaseA.status} />
            <StatusBadge status={client.phases.phaseB.status} />
            <Link to={`/clientes/${client.id}`} className="ig-link-btn">Ver detalle</Link>
          </div>
        ))
      )}
    </section>
  )
}

function StatusBadge({ status }) {
  const labels = {
    received: 'Recibido',
    accepted: 'Aceptado',
    completed: 'Completa',
    pending: 'Pendiente',
    active: 'Activa',
  }

  return <span className={`ig-status ${status}`}>{labels[status] || status}</span>
}
