export function AnswerView({ answer }) {
  return (
    <div className="panel answer">
      <div className="panel-head">
        <h3>{answer.refused ? 'No answer in the sources' : 'Answer'}</h3>
        <span className="muted">{answer.tookMs} ms</span>
      </div>
      <p className={answer.refused ? 'refusal' : undefined}>{answer.text}</p>
      {answer.citations.length > 0 && (
        <ol className="citations">
          {answer.citations.map((c) => (
            <li key={c.sourceId}>
              <b>{c.sourceTitle}</b> <small className="muted">score {c.score}</small>
              <p className="quote">{c.evidence}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
