import { memo } from 'react'

export const ArticlePanel = memo(function ArticlePanel({ article, bookmarked, onBookmark }) {
  if (!article) return <aside className="panel review-panel muted">Select an article to see it.</aside>
  return (
    <aside className="panel review-panel">
      <div className="panel-head">
        <h3>{article.title}</h3>
        <button className="secondary" onClick={() => onBookmark(article.id)}>
          {bookmarked ? '★ Bookmarked' : '☆ Bookmark'}
        </button>
      </div>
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
    </aside>
  )
})
