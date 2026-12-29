import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router'
import { selectUser } from './authSlice'

export function ForbiddenPage({ permission }) {
  const user = useSelector(selectUser)
  const { pathname } = useLocation()
  return (
    <section className="panel message-page" role="alert">
      <h2>403. Access denied</h2>
      <p>
        <code>{pathname}</code> needs the permission <code>{permission}</code>. Your role is <b>{user.roleLabel}</b>.
      </p>
      <Link to="/">Back to the dashboard</Link>
    </section>
  )
}
