import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Mock users — replace with real API calls
const MOCK_USERS = [
  { id: 1, email: 'admin@vess.network',    password: 'admin123',    name: 'Admin User',     role: 'admin',    avatar: 'AU' },
  { id: 2, email: 'operator@vess.network', password: 'operator123', name: 'Field Engineer', role: 'operator', avatar: 'FE' },
  { id: 3, email: 'viewer@vess.network',   password: 'viewer123',   name: 'Regulator View', role: 'viewer',   avatar: 'RV' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('vess_user')) } catch { return null }
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function login(email, password) {
    setLoading(true)
    setError(null)
    // Simulate network delay
    await new Promise(r => setTimeout(r, 900))
    const found = MOCK_USERS.find(u => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...safeUser } = found
      setUser(safeUser)
      sessionStorage.setItem('vess_user', JSON.stringify(safeUser))
      setLoading(false)
      return true
    }
    setError('Invalid email or password.')
    setLoading(false)
    return false
  }

  function logout() {
    setUser(null)
    sessionStorage.removeItem('vess_user')
  }

  const can = (action) => {
    const perms = {
      admin:    ['manage_users', 'create_tests', 'delete_tests', 'manage_devices', 'remote_control', 'view_reports', 'export', 'configure_alerts', 'system_settings'],
      operator: ['create_tests', 'manage_devices', 'remote_control', 'view_reports', 'export', 'configure_alerts'],
      viewer:   ['view_reports'],
    }
    return (perms[user?.role] || []).includes(action)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, can }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
