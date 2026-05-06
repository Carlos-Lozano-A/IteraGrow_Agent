import { useEffect, useState } from 'react'
import InternalShell from '../components/layout/InternalShell'
import ClientsTable from '../components/ui/ClientsTable'
import { getClientsByModule } from '../services/clientRepository'

export default function Operacion() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getClientsByModule('operacion')
      .then(setClients)
      .finally(() => setLoading(false))
  }, [])

  return (
    <InternalShell
      kicker="ITERAGROW · OPERACION"
      title="Operacion"
      subtitle="Clientes que aceptaron trabajar con IteraGrow y entran a produccion"
    >
      <ClientsTable
        clients={loading ? [] : clients}
        emptyTitle="No hay clientes en operacion."
        emptyText={loading ? 'Cargando clientes...' : 'Desde el detalle de seguimiento puedes mover un cliente aceptado a este modulo.'}
      />
    </InternalShell>
  )
}
