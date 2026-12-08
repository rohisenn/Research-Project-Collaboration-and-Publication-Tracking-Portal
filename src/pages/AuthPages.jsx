import ProtectedForm from '../components/ProtectedForm'

export function LoginPage() { return <ProtectedForm mode="login" /> }
export function RegisterPage() { return <ProtectedForm mode="register" /> }
export function ForgotPasswordPage() { return <ProtectedForm mode="forgot" /> }
