const AUTH_KEY = 'iteragrow.auth'

const demoUsers = [
  {
    email: 'admin@iteragrow.test',
    password: 'IteraGrow123',
    name: 'Equipo IteraGrow',
    role: 'Administrador',
  },
]

export function getCurrentUser() {
  try {
    return JSON.parse(window.localStorage.getItem(AUTH_KEY) || 'null')
  } catch {
    return null
  }
}

export function login({ email, password }) {
  const user = demoUsers.find(
    (candidate) => candidate.email === email.trim().toLowerCase() && candidate.password === password,
  )

  if (!user) {
    throw new Error('Credenciales invalidas')
  }

  const session = {
    email: user.email,
    name: user.name,
    role: user.role,
    loggedAt: new Date().toISOString(),
  }

  window.localStorage.setItem(AUTH_KEY, JSON.stringify(session))
  return session
}

export function logout() {
  window.localStorage.removeItem(AUTH_KEY)
}
