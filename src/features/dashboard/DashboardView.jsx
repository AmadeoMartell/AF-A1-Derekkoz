import { Link } from 'react-router'
import { ReviewProgress } from '../../shared/ui/ReviewProgress'

const number = (n) => n.toLocaleString('en-US').replace(/,/g, ' ')

export function DashboardView({ data }) {
  const { corpora, review, retrieval, citationAccuracy, deadline } = data
  return (
    <>
      <div className="cards">
        {corpora.map((c) => (
          <div key={c.name} className="panel stat">
            <span className="stat-label">{c.name}</span>
            <b>{number(c.documents)}</b>
            <span className="muted">{c.unit}</span>
          </div>
        ))}
        <div className="panel stat">
          <span className="stat-label">Best nDCG@10</span>
          <b>{retrieval.ndcg.toFixed(3)}</b>
          <span className="muted">{retrieval.method}, {retrieval.queries}</span>
        </div>
        <div className="panel stat">
          <span className="stat-label">Correct article in top-5</span>
          <b>{(citationAccuracy * 100).toFixed(1)}%</b>
          <span className="muted">answer generation, legal set</span>
        </div>
      </div>
      <div className="panel">
        <div className="panel-head">
          <h3>Test set review</h3>
          <Link to="/testset">Open review →</Link>
        </div>
        <ReviewProgress counts={review} />
      </div>
      <div className="panel deadline">
        <span className="stat-label">Next deadline</span>
        <b>{deadline.title}</b>
        <span>{deadline.date}</span>
      </div>
    </>
  )
}
