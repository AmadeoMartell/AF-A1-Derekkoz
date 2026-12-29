import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router'
import { useAsync } from '../../shared/hooks/useAsync'
import { login, selectToken } from './authSlice'
import { LoginForm } from './LoginForm'

const ACCOUNTS = [
  { label: 'Administrator', email: 'admin@derekkoz.kz', password: 'derekkoz' },
  { label: 'Manager', email: 'manager@derekkoz.kz', password: 'derekkoz' },
  { label: 'Regular User', email: 'user@derekkoz.kz', password: 'derekkoz' },
]

export function LoginPage() {
  const token = useSelector(selectToken)
  const dispatch = useDispatch()
  const from = useLocation().state?.from
  const [account, setAccount] = useState(ACCOUNTS[0])
  const signIn = useAsync((credentials) => dispatch(login(credentials)).unwrap())

  if (token) return <Navigate to={from ?? '/'} replace />

  return (
    <div className="login-page">
      <LoginForm
        accounts={ACCOUNTS}
        account={account}
        from={from}
        loading={signIn.status === 'loading'}
        error={signIn.error}
        onPick={setAccount}
        onSubmit={signIn.run}
      />
    </div>
  )
}
