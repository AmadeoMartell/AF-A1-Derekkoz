import { memo } from 'react'

export const CorpusStats = memo(function CorpusStats({ stats }) {
  return (
    <div className="panel corpus-stats">
      <div className="stat">
        <span className="stat-label">Articles</span>
        <b>{stats.total}</b>
        <small className="muted">
          {stats.inForce} in force, {stats.repealed} repealed
        </small>
      </div>
      <div className="stat">
        <span className="stat-label">Average length</span>
        <b>{stats.avgWords}</b>
        <small className="muted">words</small>
      </div>
      <div className="stat">
        <span className="stat-label">Largest acts</span>
        {stats.topActs.map(([act, n]) => (
          <small key={act} className="top-act">
            {n} · {act}
          </small>
        ))}
      </div>
      <div className="stat">
        <span className="stat-label">Frequent terms</span>
        <div className="terms">
          {stats.topTerms.map(([term, n]) => (
            <span key={term} className="term">
              {term} <small>{n}</small>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
})
