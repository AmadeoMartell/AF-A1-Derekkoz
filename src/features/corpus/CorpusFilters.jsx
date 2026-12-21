import { memo } from 'react'

export const CorpusFilters = memo(function CorpusFilters({ filter, acts, onChange }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search article title or text"
        value={filter.query}
        onChange={(e) => onChange({ query: e.target.value })}
      />
      <select value={filter.act} onChange={(e) => onChange({ act: e.target.value })} aria-label="Act">
        <option value="all">All acts</option>
        {acts.map((act) => (
          <option key={act} value={act}>
            {act}
          </option>
        ))}
      </select>
      <select value={filter.status} onChange={(e) => onChange({ status: e.target.value })} aria-label="Status">
        <option value="all">Any status</option>
        <option value="in_force">in force</option>
        <option value="repealed">repealed</option>
      </select>
      <label className="inline">
        <input type="checkbox" checked={filter.bookmarked} onChange={(e) => onChange({ bookmarked: e.target.checked })} />
        Bookmarked
      </label>
    </div>
  )
})
