import { Link, useOutletContext } from 'react-router'

export function ArticleQuestions() {
  const { questions } = useOutletContext()
  if (questions.length === 0) return <p className="muted">The test set has no questions about this article.</p>
  return (
    <ul className="question-links">
      {questions.map((q) => (
        <li key={q.id}>
          <Link to={`/testset/${q.id}`}>
            #{q.id} {q.question}
          </Link>
        </li>
      ))}
    </ul>
  )
}
