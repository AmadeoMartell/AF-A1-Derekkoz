export function QuestionFilters({ filter, onChange }) {
  return (
    <div className="filters">
      <select value={filter.corpus} onChange={(e) => onChange({ corpus: e.target.value })} aria-label="Corpus">
        <option value="all">All corpora</option>
        <option value="legal">Legal</option>
        <option value="science">Science</option>
      </select>
      <select value={filter.status} onChange={(e) => onChange({ status: e.target.value })} aria-label="Status">
        <option value="all">All statuses</option>
        <option value="draft">draft</option>
        <option value="ok">ok</option>
        <option value="edit">edit</option>
        <option value="reject">reject</option>
      </select>
      <input
        type="search"
        placeholder="Search question or source"
        value={filter.query}
        onChange={(e) => onChange({ query: e.target.value })}
      />
    </div>
  )
}
