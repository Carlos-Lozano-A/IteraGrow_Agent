import { apiRequest } from './apiClient'

const STORAGE_KEY = 'iteragrow.clients'

function readLocalClients() {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function writeLocalClients(clients) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clients))
}

function createLocalClientRecord({ form, system }) {
  const clients = readLocalClients()
  const now = new Date().toISOString()
  const id = window.crypto?.randomUUID?.() || `client-${Date.now()}`
  const record = {
    id,
    createdAt: now,
    updatedAt: now,
    status: 'received',
    module: 'seguimiento',
    phase: 'phase-a',
    client: {
      businessName: form.nombre,
      contactName: form.cNombre,
      email: form.cEmail,
      city: form.ciudad,
    },
    form,
    phases: {
      phaseA: {
        status: 'completed',
        completedAt: now,
        system,
      },
      phaseB: {
        status: 'pending',
        completedAt: null,
        production: null,
      },
    },
  }

  writeLocalClients([record, ...clients])
  return record
}

export async function getClients() {
  try {
    const payload = await apiRequest('/api/clients')
    return payload.clients
  } catch (error) {
    console.warn('Using local clients fallback:', error.message)
    return readLocalClients().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }
}

export async function getClientsByModule(moduleName) {
  try {
    const payload = await apiRequest(`/api/clients?module=${encodeURIComponent(moduleName)}`)
    return payload.clients
  } catch (error) {
    console.warn('Using local clients fallback:', error.message)
    return (await getClients()).filter((client) => (client.module || 'seguimiento') === moduleName)
  }
}

export async function getClientById(clientId) {
  try {
    const payload = await apiRequest(`/api/clients/${clientId}`)
    return payload.client
  } catch (error) {
    console.warn('Using local client fallback:', error.message)
    return readLocalClients().find((client) => client.id === clientId) || null
  }
}

export async function acceptClient(clientId) {
  try {
    const payload = await apiRequest(`/api/clients/${clientId}/accept`, {
      method: 'PATCH',
    })
    return payload.client
  } catch (error) {
    console.warn('Using local accept fallback:', error.message)
    const now = new Date().toISOString()
    const clients = readLocalClients()
    const updatedClients = clients.map((client) => {
      if (client.id !== clientId) return client

      return {
        ...client,
        updatedAt: now,
        status: 'accepted',
        module: 'operacion',
        acceptedAt: now,
        phases: {
          ...client.phases,
          phaseB: {
            ...client.phases.phaseB,
            status: 'active',
            startedAt: now,
          },
        },
      }
    })

    writeLocalClients(updatedClients)
    return updatedClients.find((client) => client.id === clientId) || null
  }
}

export async function saveClientRecord({ form, system }) {
  try {
    const payload = await apiRequest('/api/clients', {
      method: 'POST',
      body: JSON.stringify({ form, system }),
    })
    return payload.client
  } catch (error) {
    console.warn('Using local save fallback:', error.message)
    return createLocalClientRecord({ form, system })
  }
}
