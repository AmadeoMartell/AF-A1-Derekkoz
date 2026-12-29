import { useSelector } from 'react-redux'
import { selectAdmin } from './adminSlice'

export function RolesPage() {
  const { roles, permissions } = useSelector(selectAdmin)
  return (
    <div className="panel">
      <table className="table roles">
        <thead>
          <tr>
            <th>Permission</th>
            <th>What it opens</th>
            {roles.map((r) => (
              <th key={r.id}>{r.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {permissions.map((p) => (
            <tr key={p.id}>
              <td>
                <code>{p.id}</code>
              </td>
              <td>{p.description}</td>
              {roles.map((r) => (
                <td key={r.id}>{r.permissions.includes(p.id) ? 'yes' : 'no'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
