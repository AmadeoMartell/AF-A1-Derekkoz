import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router'
import { AsyncView } from '../../shared/ui/AsyncView'
import { fetchMe, selectAuth } from './authSlice'

export function RequireAuth() {
  const { token, user, status, error } = useSelector(selectAuth)
  const { pathname, search } = useLocation()
  const dispatch = useDispatch()
  const load = useCallback(() => dispatch(fetchMe()), [dispatch])
  const needsUser = !!token && !user

  useEffect(() => {
    if (needsUser) load()
  }, [needsUser, load])

  if (!token) return <Navigate to="/login" replace state={{ from: pathname + search }} />
  if (!user) return <AsyncView status={status} error={error} onRetry={load} hasData={false} />
  return <Outlet />
}
