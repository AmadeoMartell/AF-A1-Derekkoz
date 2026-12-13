import { useDispatch, useSelector } from 'react-redux'
import { useAsync } from '../../shared/hooks/useAsync'
import { selectUser, updateProfile } from './authSlice'

export function ProfilePage() {
  const user = useSelector(selectUser)
  const dispatch = useDispatch()
  const save = useAsync((profile) => dispatch(updateProfile(profile)).unwrap())

  const submit = (e) => {
    e.preventDefault()
    save.run(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <section>
      <h2>Profile</h2>
      <form className="panel form" onSubmit={submit}>
        <label>
          Email
          <input value={user.email} disabled />
        </label>
        <label>
          Full name
          <input name="name" defaultValue={user.name} />
        </label>
        <label>
          Affiliation
          <input name="affiliation" defaultValue={user.affiliation} />
        </label>
        <label>
          Research topic
          <textarea name="topic" rows={3} defaultValue={user.topic} />
        </label>
        <div className="row">
          <button disabled={save.status === 'loading'}>{save.status === 'loading' ? 'Saving…' : 'Save'}</button>
          {save.status === 'success' && <span className="ok">Profile saved</span>}
          {save.status === 'error' && <span className="error">{save.error}</span>}
        </div>
      </form>
    </section>
  )
}
