const REVIEW_STATUSES = ['ok', 'edit', 'reject', 'draft']

export function ReviewProgress({ counts }) {
  const total = REVIEW_STATUSES.reduce((sum, s) => sum + (counts[s] ?? 0), 0)
  return (
    <div className="review-progress">
      <div className="stack-bar">
        {REVIEW_STATUSES.map((s) => (
          <span key={s} className={`seg status-${s}`} style={{ flexGrow: counts[s] ?? 0 }} />
        ))}
      </div>
      <div className="legend">
        {REVIEW_STATUSES.map((s) => (
          <span key={s}>
            <i className={`dot status-${s}`} /> {s} {counts[s] ?? 0}
          </span>
        ))}
        <span className="muted">reviewed {total - (counts.draft ?? 0)} of {total}</span>
      </div>
    </div>
  )
}

export function StatusChip({ status }) {
  return <span className={`chip status-${status}`}>{status}</span>
}
