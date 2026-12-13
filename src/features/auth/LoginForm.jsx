export function LoginForm({ demo, loading, error, onSubmit }) {
  const submit = (e) => {
    e.preventDefault()
    onSubmit(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <form className="panel login-form" onSubmit={submit}>
      <h1>Derekköz</h1>
      <p className="muted">Research workbench for Kazakh legal and scientific question answering</p>
      <label>
        Email
        <input name="email" type="email" required defaultValue={demo.email} autoComplete="username" />
      </label>
      <label>
        Password
        <input name="password" type="password" required defaultValue={demo.password} autoComplete="current-password" />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      <p className="hint">
        Demo account: <b>{demo.email}</b> / <b>{demo.password}</b>
      </p>
    </form>
  )
}
