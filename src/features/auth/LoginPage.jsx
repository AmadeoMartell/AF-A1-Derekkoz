import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router'
import { useAsync } from '../../shared/hooks/useAsync'
import { login, selectToken } from './authSlice'
import { LoginForm } from './LoginForm'

const DEMO = { email: 'researcher@derekkoz.kz', password: 'derekkoz' }

export function LoginPage() {
  const token = useSelector(selectToken)
  const dispatch = useDispatch()
  const location = useLocation()
  const signIn = useAsync((credentials) => dispatch(login(credentials)).unwrap())

  if (token) return <Navigate to={location.state?.from ?? '/'} replace />

  return (
    <div className="login-page">
      <LoginForm demo={DEMO} loading={signIn.status === 'loading'} error={signIn.error} onSubmit={signIn.run} />
    </div>
  )
}
