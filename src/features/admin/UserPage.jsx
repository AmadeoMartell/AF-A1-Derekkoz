import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router'
import { useAsync } from '../../shared/hooks/useAsync'
import { Placeholder } from '../../shared/ui/Placeholder'
import { selectUser } from '../auth'
import { selectAdmin, setRole } from './adminSlice'

export function UserPage() {
  const { userId } = useParams()
  const { users } = useSelector(selectAdmin)
  const user = users.find((u) => u.id === Number(userId))
  if (!user) return <Placeholder>User {userId} does not exist.</Placeholder>
  return <UserForm key={user.id} user={user} />
}

function UserForm({ user }) {
  const dispatch = useDispatch()
  const { roles } = useSelector(selectAdmin)
  const isSelf = useSelector(selectUser).id === user.id
  const save = useAsync((role) => dispatch(setRole({ id: user.id, role })).unwrap())

  const submit = (e) => {
    e.preventDefault()
    save.run(new FormData(e.currentTarget).get('role'))
  }

  return (
    <form className="panel review-panel" onSubmit={submit}>
      <h3>{user.name}</h3>
      <p className="muted">{user.email}</p>
      <label>
        Role
        <select key={user.role} name="role" defaultValue={user.role} disabled={isSelf}>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </label>
      {isSelf && <p className="hint">You cannot change your own role.</p>}
      <div className="row">
        <button disabled={isSelf || save.status === 'loading'}>{save.status === 'loading' ? 'Saving…' : 'Save role'}</button>
        {save.status === 'success' && <span className="ok">Role saved</span>}
        {save.status === 'error' && <span className="error">{save.error}</span>}
      </div>
    </form>
  )
}
