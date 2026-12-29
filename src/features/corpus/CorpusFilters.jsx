import { memo } from 'react'
import { SearchInput } from '../../shared/ui/SearchInput'

export const CorpusFilters = memo(function CorpusFilters({ filter, acts, delay, resetKey, onChange, onReset }) {
  return (
    <div className="filters">
      <SearchInput
        key={resetKey}
        placeholder="Search article title or text"
        value={filter.q}
        delay={delay}
        onChange={(q) => onChange({ q })}
      />
      <select value={filter.act} onChange={(e) => onChange({ act: e.target.value })} aria-label="Act">
        <option value="">All acts</option>
        {acts.map((act) => (
          <option key={act} value={act}>
            {act}
          </option>
        ))}
      </select>
      <select value={filter.status} onChange={(e) => onChange({ status: e.target.value })} aria-label="Status">
        <option value="">Any status</option>
        <option value="in_force">in force</option>
        <option value="repealed">repealed</option>
      </select>
      <label className="inline">
        <input
          type="checkbox"
          checked={filter.bookmarked === '1'}
          onChange={(e) => onChange({ bookmarked: e.target.checked ? '1' : '' })}
        />
        Bookmarked
      </label>
      <button className="secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  )
})
