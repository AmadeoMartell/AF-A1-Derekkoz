import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router'
import { AsyncView } from '../../shared/ui/AsyncView'
import { fetchAdmin, selectAdmin } from './adminSlice'

export function AdminPage() {
  const dispatch = useDispatch()
  const { status, error, users } = useSelector(selectAdmin)
  const load = useCallback((force) => dispatch(fetchAdmin({ force })), [dispatch])

  useEffect(() => {
    load(false)
  }, [load])

  return (
    <section>
      <h2>Administration</h2>
      <nav className="tabs">
        <NavLink to="/admin/users">Users</NavLink>
        <NavLink to="/admin/roles">Roles and permissions</NavLink>
      </nav>
      <AsyncView status={status} error={error} onRetry={() => load(true)} hasData={users.length > 0}>
        <Outlet />
      </AsyncView>
    </section>
  )
}
