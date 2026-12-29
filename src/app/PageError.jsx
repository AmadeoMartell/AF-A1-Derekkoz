import { useRouteError } from 'react-router'

export function PageError() {
  const error = useRouteError()
  return (
    <section className="panel message-page" role="alert">
      <h2>The page crashed</h2>
      <p className="error">{error?.message ?? 'Unknown error'}</p>
      <button onClick={() => window.location.reload()}>Reload the page</button>
    </section>
  )
}
