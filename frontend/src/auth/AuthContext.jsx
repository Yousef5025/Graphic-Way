import { useEffect, useState } from 'react'
import { getUserApi, loginApi, logoutApi, registerApi } from '../services/apiClient'
import AuthContext from './context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('auth_token')

    if (!token) {
      setLoading(false)
      return
    }

    getUserApi()
      .then(({ data }) => {
        const currentUser = data.data.user
        setUser(currentUser)
        localStorage.setItem('auth_user', JSON.stringify(currentUser))
      })
      .catch(() => {
        setUser(null)
        localStorage.removeItem('auth_user')
        localStorage.removeItem('auth_token')
      })
      .finally(() => setLoading(false))
  }, [])

  const saveSession = (payload) => {
    const token = payload.data.token
    const currentUser = payload.data.user
    localStorage.setItem('auth_token', token)
    localStorage.setItem('auth_user', JSON.stringify(currentUser))
    setUser(currentUser)
  }

  const login = async (credentials) => {
    const { data } = await loginApi(credentials)
    saveSession(data)
    return data.data.user
  }

  const register = async (payload) => {
    const { data } = await registerApi(payload)
    saveSession(data)
    return data.data.user
  }

  const logout = async () => {
    try {
      await logoutApi()
    } finally {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

