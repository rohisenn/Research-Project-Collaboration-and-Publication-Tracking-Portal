import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from './LoadingSpinner'

export default function ProtectedRoute({ children }) {
  const { session, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingSpinner fullScreen label="Loading workspace" />
  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return children
}
