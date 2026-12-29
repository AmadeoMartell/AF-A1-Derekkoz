import { useOutletContext } from 'react-router'

export function ArticleText() {
  const article = useOutletContext()
  return (
    <dl>
      <dt>Act</dt>
      <dd>{article.act}</dd>
      <dt>Document id</dt>
      <dd>
        <code>{article.docId}</code>
      </dd>
      <dt>Status</dt>
      <dd>{article.status === 'in_force' ? 'in force' : 'repealed'}</dd>
      <dt>Length</dt>
      <dd>
        {article.words} words, {article.chars} characters
      </dd>
      <dt>Beginning of the text</dt>
      <dd className="quote">{article.text}…</dd>
    </dl>
  )
}
