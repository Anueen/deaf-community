import {

  useEffect,
  useState,
} from 'react'

import {
  watchAuth,
  checkAdmin,
  loginAdmin,
  logoutAdmin,
} from '../services/authService'

import { AuthContext } from './auth'

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    let requestId = 0

    const unsubscribe = watchAuth(async (user) => {
      const currentId = ++requestId

      setLoading(true)
      setAdmin(null)

      try {
        const result = await checkAdmin(user)

        if (mounted && currentId === requestId) {
          setAdmin(result)
        }
      } catch {
        if (mounted && currentId === requestId) {
          setAdmin(null)
        }
      } finally {
        if (mounted && currentId === requestId) {
          setLoading(false)
        }
      }
    })

    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        login: loginAdmin,
        logout: logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}


