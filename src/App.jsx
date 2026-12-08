import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import { ForgotPasswordPage, LoginPage, RegisterPage } from './pages/AuthPages'
import DashboardHome, { PlaceholderPage } from './pages/DashboardPages'
import DashboardLayout from './components/DashboardLayout'

function RoleWorkspace({ role }) {
  return <DashboardLayout role={role} />
}

export default function App() {
  return <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    {['admin', 'faculty', 'student'].map((role) => <Route key={role} path={`/${role}`} element={<RoleWorkspace role={role} />}><Route index element={<Navigate to="dashboard" replace />} /><Route path="dashboard" element={<DashboardHome role={role} />} /><Route path="projects" element={<PlaceholderPage title="Research projects" description="Discover, organize and manage research initiatives." />} /><Route path="researchers" element={<PlaceholderPage title="Researchers" description="Meet the people shaping your academic research community." />} /><Route path="settings" element={<PlaceholderPage title="Workspace settings" description="Manage your profile and workspace preferences." />} /></Route>)}
    <Route path="/dashboard" element={<Navigate to="/login" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}
