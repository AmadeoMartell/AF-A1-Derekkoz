import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router'
import { logout, selectToken } from './authSlice'

export function LogoutPage() {
  const token = useSelector(selectToken)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(logout())
  }, [dispatch])

  return token ? null : <Navigate to="/login" replace />
}
