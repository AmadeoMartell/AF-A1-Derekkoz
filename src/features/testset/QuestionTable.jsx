import { StatusChip } from '../../shared/ui/ReviewProgress'

export function QuestionTable({ items, selectedId, saving, onSelect }) {
  return (
    <div className="panel table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Corpus</th>
            <th>Question</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((q) => (
            <tr key={q.id} className={q.id === selectedId ? 'selected' : undefined} onClick={() => onSelect(q.id)}>
              <td>{q.id}</td>
              <td>
                {q.corpus}
                {q.type === 'unanswerable' && <small className="muted"> no answer</small>}
              </td>
              <td className="question-cell">{q.editedQuestion || q.question}</td>
              <td>{saving[q.id] ? <span className="muted">saving…</span> : <StatusChip status={q.status} />}</td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={4} className="muted">
                No questions match the filter
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
