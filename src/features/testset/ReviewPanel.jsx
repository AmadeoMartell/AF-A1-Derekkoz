import { useState } from 'react'
import { StatusChip } from '../../shared/ui/ReviewProgress'

export function ReviewPanel({ question, saving, canReview, onReview }) {
  const [edited, setEdited] = useState(question.editedQuestion || question.question)
  const changed = edited.trim() && edited.trim() !== question.question

  return (
    <aside className="panel review-panel">
      <div className="panel-head">
        <h3>Question #{question.id}</h3>
        <StatusChip status={question.status} />
      </div>
      <dl>
        <dt>Source</dt>
        <dd>
          {question.sourceTitle} <small className="muted">({question.sourceId})</small>
        </dd>
        <dt>Type</dt>
        <dd>{question.type === 'answerable' ? 'answer is in the source' : 'source does not answer (refusal test)'}</dd>
        <dt>Reference answer</dt>
        <dd>{question.answer || '—'}</dd>
        <dt>{question.type === 'answerable' ? 'Evidence quote' : 'Why no answer'}</dt>
        <dd className="quote">{question.evidence}</dd>
      </dl>
      {canReview ? (
        <>
          <label>
            Question
            <textarea rows={4} value={edited} onChange={(e) => setEdited(e.target.value)} />
          </label>
          <div className="row">
            <button className="btn-ok" disabled={saving} onClick={() => onReview('ok')}>
              OK
            </button>
            <button className="btn-edit" disabled={saving || !changed} onClick={() => onReview('edit', edited.trim())}>
              Save edit
            </button>
            <button className="btn-reject" disabled={saving} onClick={() => onReview('reject')}>
              Reject
            </button>
            {question.status !== 'draft' && (
              <button className="secondary" disabled={saving} onClick={() => onReview('draft')}>
                Back to draft
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <p>{question.editedQuestion || question.question}</p>
          <p className="hint">Read only. Reviewing needs the Manager or Administrator role.</p>
        </>
      )}
    </aside>
  )
}
