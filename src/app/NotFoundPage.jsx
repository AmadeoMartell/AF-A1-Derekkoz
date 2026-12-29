import { Link, useLocation } from 'react-router'

export function NotFoundPage() {
  const { pathname } = useLocation()
  return (
    <section className="panel message-page">
      <h2>404. Page not found</h2>
      <p>
        There is no page <code>{pathname}</code>.
      </p>
      <Link to="/">Back to the dashboard</Link>
    </section>
  )
}
