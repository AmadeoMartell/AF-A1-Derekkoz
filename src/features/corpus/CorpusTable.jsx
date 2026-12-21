import { memo } from 'react'
import { List } from 'react-window'
import { Highlight } from './Highlight'

const COLUMNS = [
  ['id', '#'],
  ['act', 'Act'],
  ['title', 'Article'],
  ['words', 'Words'],
]

const CorpusRow = memo(function CorpusRow({ index, style, ariaAttributes, rows, query, selectedId, bookmarks, onSelect, onBookmark }) {
  const article = rows[index]
  return (
    <div
      {...ariaAttributes}
      style={style}
      className={article.id === selectedId ? 'corpus-row selected' : 'corpus-row'}
      onClick={() => onSelect(article.id)}
    >
      <span>{article.id}</span>
      <span className="act-cell">{article.act}</span>
      <span>
        <Highlight text={article.title} query={query} />
        {article.status === 'repealed' && <small className="muted"> repealed</small>}
      </span>
      <span className="num">{article.words}</span>
      <button
        className="link star"
        aria-label="Bookmark"
        onClick={(e) => {
          e.stopPropagation()
          onBookmark(article.id)
        }}
      >
        {bookmarks[article.id] ? '★' : '☆'}
      </button>
    </div>
  )
})

export const CorpusTable = memo(function CorpusTable({ rows, query, sort, selectedId, bookmarks, onSelect, onBookmark, onSort }) {
  return (
    <div className="panel table-wrap corpus-wrap corpus-grid" role="table">
      <div className="corpus-row corpus-head" role="row">
        {COLUMNS.map(([key, label]) => (
          <span key={key} role="columnheader">
            <button className="link" onClick={() => onSort(key)}>
              {label} {sort.key === key && (sort.dir > 0 ? '▲' : '▼')}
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
          rowProps={{ rows, query, selectedId, bookmarks, onSelect, onBookmark }}
        />
      )}
    </div>
  )
})
