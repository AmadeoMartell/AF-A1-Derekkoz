import { useState } from 'react'
import { useApi } from '../../shared/api/ApiContext'
import { useAsync } from '../../shared/hooks/useAsync'
import { AnswerView } from './AnswerView'

const EXAMPLES = [
  'Сумен жабдықтау шартын бұзу үшін су ұйымына қанша уақыт бұрын хабарлау керек?',
  'Мемлекеттік орман қоры учаскелерінде кесу жасы неге байланысты белгіленеді?',
  'Алматыда метро билеті қанша тұрады?',
]

export function AskPage() {
  const api = useApi()
  const [question, setQuestion] = useState(EXAMPLES[0])
  const ask = useAsync(api.ask.ask)

  const submit = (e) => {
    e.preventDefault()
    ask.run(question.trim())
  }

  return (
    <section>
      <h2>Ask Derekköz</h2>
      <p className="muted">
        Retrieval-augmented answer with numbered citations over the sources of the test set. If the sources do not contain the
        answer, the system refuses instead of guessing.
      </p>
      <form className="panel form" onSubmit={submit}>
        <label>
          Question in Kazakh
          <textarea rows={3} value={question} onChange={(e) => setQuestion(e.target.value)} />
        </label>
        <div className="row">
          <button disabled={!question.trim() || ask.status === 'loading'}>{ask.status === 'loading' ? 'Searching…' : 'Ask'}</button>
          {EXAMPLES.map((q, i) => (
            <button type="button" key={q} className="secondary" onClick={() => setQuestion(q)}>
              Example {i + 1}
            </button>
          ))}
        </div>
      </form>
      {ask.status === 'loading' && (
        <p className="loading" role="status">
          <span className="spinner" /> Retrieving sources and generating the answer…
        </p>
      )}
      {ask.status === 'error' && (
        <div className="alert" role="alert">
          <span>{ask.error}</span>
          <button onClick={() => ask.run(question.trim())}>Retry</button>
        </div>
      )}
      {ask.status === 'success' && <AnswerView answer={ask.data} />}
    </section>
  )
}
