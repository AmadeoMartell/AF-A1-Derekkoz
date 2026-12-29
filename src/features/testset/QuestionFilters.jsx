import { SearchInput } from '../../shared/ui/SearchInput'

export function QuestionFilters({ filter, delay, resetKey, onChange, onReset }) {
  return (
    <div className="filters">
      <select value={filter.corpus} onChange={(e) => onChange({ corpus: e.target.value })} aria-label="Corpus">
        <option value="">All corpora</option>
        <option value="legal">Legal</option>
        <option value="science">Science</option>
      </select>
      <select value={filter.status} onChange={(e) => onChange({ status: e.target.value })} aria-label="Status">
        <option value="">All statuses</option>
        <option value="draft">draft</option>
        <option value="ok">ok</option>
        <option value="edit">edit</option>
        <option value="reject">reject</option>
      </select>
      <SearchInput
        key={resetKey}
        placeholder="Search question or source"
        value={filter.q}
        delay={delay}
        onChange={(q) => onChange({ q })}
      />
      <button className="secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}
