import { memo } from 'react'
import { Link, useLocation } from 'react-router'
import { List } from 'react-window'
import { Highlight } from './Highlight'

const COLUMNS = [
  ['id', '#'],
  ['act', 'Act'],
  ['title', 'Article'],
  ['words', 'Words'],
]

const CorpusRow = memo(function CorpusRow({ index, style, ariaAttributes, rows, query, search, selectedId, bookmarks, onBookmark }) {
  const article = rows[index]
  return (
    <div
      {...ariaAttributes}
      style={style}
      className={article.id === selectedId ? 'corpus-row selected' : 'corpus-row'}
    >
      <span>{article.id}</span>
      <span className="act-cell">{article.act}</span>
      <span>
        <Link className="row-link" to={{ pathname: `/corpus/${article.id}`, search }}>
          <Highlight text={article.title} query={query} />
        </Link>
        {article.status === 'repealed' && <small className="muted"> repealed</small>}
      </span>
      <span className="num">{article.words}</span>
      <button
        className="link star"
        aria-label="Bookmark"
        onClick={() => onBookmark(article.id)}
      >
        {bookmarks[article.id] ? '★' : '☆'}
      </button>
    </div>
  )
})

export const CorpusTable = memo(function CorpusTable({ rows, query, sort, dir, selectedId, bookmarks, onBookmark, onSort }) {
  const { search } = useLocation()
  return (
    <div className="panel table-wrap corpus-wrap corpus-grid" role="table">
      <div className="corpus-row corpus-head" role="row">
        {COLUMNS.map(([key, label]) => (
          <span key={key} role="columnheader">
            <button className="link" onClick={() => onSort(key)}>
              {label} {sort === key && (dir === 'asc' ? '▲' : '▼')}
            </button>
          </span>
        ))}
        <span />
      </div>
      {rows.length === 0 ? (
        <p className="muted empty">No articles match the filter</p>
      ) : (
        <List
          className="corpus-list"
          rowComponent={CorpusRow}
          rowCount={rows.length}
          rowHeight={41}
          overscanCount={5}
          rowProps={{ rows, query, search, selectedId, bookmarks, onBookmark }}
        />
      )}
    </div>
  )
})
