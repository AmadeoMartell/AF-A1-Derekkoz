import { useSelector } from 'react-redux'
import { Outlet } from 'react-router'
import { selectCan } from './authSlice'
import { ForbiddenPage } from './ForbiddenPage'

export function RequirePermission({ permission }) {
  const allowed = useSelector(selectCan(permission))
  return allowed ? <Outlet /> : <ForbiddenPage permission={permission} />
}
