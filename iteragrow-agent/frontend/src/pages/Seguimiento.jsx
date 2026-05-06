import { useEffect, useState } from 'react'
import InternalShell from '../components/layout/InternalShell'
import ClientsTable from '../components/ui/ClientsTable'
import { getClientsByModule } from '../services/clientRepository'

export default function Seguimiento() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getClientsByModule('seguimiento')
      .then(setClients)
      .finally(() => setLoading(false))
  }, [])

  return (
    <InternalShell
      kicker="ITERAGROW · SEGUIMIENTO"
      title="Seguimiento comercial"
      subtitle="Clientes que diligenciaron el formulario y aun no han pasado a operacion"
    >
      <ClientsTable
        clients={loading ? [] : clients}
        emptyTitle="No hay clientes en seguimiento."
        emptyText={loading ? 'Cargando clientes...' : 'Cuando un cliente diligencie el link publico, aparecera aqui.'}
      />
    </InternalShell>
  )
}
