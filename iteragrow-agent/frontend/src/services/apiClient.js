const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001'

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(payload.message || payload.error || 'API request failed')
  }

  return payload
}

export { API_URL }
