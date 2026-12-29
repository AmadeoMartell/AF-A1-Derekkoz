export function LoginForm({ accounts, account, from, loading, error, onPick, onSubmit }) {
  const submit = (e) => {
    e.preventDefault()
    onSubmit(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <form className="panel login-form" onSubmit={submit}>
      <h1>Derekköz</h1>
      <p className="muted">Research workbench for Kazakh legal and scientific question answering</p>
      {from && (
        <p className="hint" role="status">
          Sign in to open <code>{from}</code>
        </p>
      )}
      <div>
        <span className="hint">Demo account</span>
        <div className="row">
          {accounts.map((a) => (
            <button
              key={a.email}
              type="button"
              className={a.email === account.email ? undefined : 'secondary'}
              aria-pressed={a.email === account.email}
              onClick={() => onPick(a)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
      <label>
        Email
        <input key={account.email} name="email" type="email" required defaultValue={account.email} autoComplete="username" />
      </label>
      <label>
        Password
        <input
          key={account.email}
          name="password"
          type="password"
          required
          defaultValue={account.password}
          autoComplete="current-password"
        />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}
