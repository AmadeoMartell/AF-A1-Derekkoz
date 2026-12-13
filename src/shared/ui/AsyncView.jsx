export function AsyncView({ status, error, onRetry, hasData, children }) {
  return (
    <>
      {status === 'loading' && (
        <p className="loading" role="status">
          <span className="spinner" /> {hasData ? 'Refreshing…' : 'Loading…'}
        </p>
      )}
      {status === 'failed' && (
        <div className="alert" role="alert">
          <span>{error}</span>
          {onRetry && <button onClick={onRetry}>Retry</button>}
        </div>
      )}
      {hasData && children}
    </>
  )
}
