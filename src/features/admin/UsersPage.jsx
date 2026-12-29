import { useSelector } from 'react-redux'
import { Link, Outlet, useLocation, useMatch } from 'react-router'
import { useUrlFilters } from '../../shared/hooks/useUrlFilters'
import { selectAdmin } from './adminSlice'

const DEFAULTS = { role: '' }

export function UsersPage() {
  const { users, roles } = useSelector(selectAdmin)
  const { filter, setFilter } = useUrlFilters(DEFAULTS)
  const { search } = useLocation()
  const selectedId = Number(useMatch('/admin/users/:userId')?.params.userId)
  const visible = users.filter((u) => !filter.role || u.role === filter.role)

  return (
    <>
      <div className="filters">
        <select value={filter.role} onChange={(e) => setFilter({ role: e.target.value })} aria-label="Role">
          <option value="">All roles</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
      <div className="split">
        <div className="panel table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((u) => (
                <tr key={u.id} className={u.id === selectedId ? 'selected' : undefined}>
                  <td>
                    <Link className="row-link" to={{ pathname: `/admin/users/${u.id}`, search }}>
                      {u.name}
                    </Link>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.roleLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Outlet />
      </div>
    </>
  )
}
