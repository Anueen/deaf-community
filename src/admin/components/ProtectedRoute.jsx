import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/auth'

export default function ProtectedRoute() {
  const { admin, loading } = useAuth()

  if (loading) {
    return (
      <div
        role="status"
        className="flex min-h-screen items-center justify-center bg-slate-50"
      >
        <p className="text-sm font-medium text-slate-600">
          Verifying admin access...
        </p>
      </div>
    )
  }

  if (!admin) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

