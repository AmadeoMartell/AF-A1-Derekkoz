import { Highlight } from './Highlight'

const COLUMNS = [
  ['id', '#'],
  ['act', 'Act'],
  ['title', 'Article'],
  ['words', 'Words'],
]

function CorpusRow({ article, query, selected, bookmarked, onSelect, onBookmark }) {
  return (
    <tr className={selected ? 'selected' : undefined} onClick={() => onSelect(article.id)}>
      <td>{article.id}</td>
      <td className="act-cell">{article.act}</td>
      <td>
        <Highlight text={article.title} query={query} />
        {article.status === 'repealed' && <small className="muted"> repealed</small>}
      </td>
      <td className="num">{article.words}</td>
      <td>
        <button
          className="link star"
          aria-label="Bookmark"
          onClick={(e) => {
            e.stopPropagation()
            onBookmark(article.id)
          }}
        >
          {bookmarked ? '★' : '☆'}
        </button>
      </td>
    </tr>
  )
}

export function CorpusTable({ rows, query, sort, selectedId, bookmarks, onSelect, onBookmark, onSort }) {
  return (
    <div className="panel table-wrap corpus-wrap">
      <table className="table corpus-table">
        <thead>
          <tr>
            {COLUMNS.map(([key, label]) => (
              <th key={key}>
                <button className="link" onClick={() => onSort(key)}>
                  {label} {sort.key === key && (sort.dir > 0 ? '▲' : '▼')}
                </button>
              </th>
            ))}
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <CorpusRow
              key={a.id}
              article={a}
              query={query}
              selected={a.id === selectedId}
              bookmarked={!!bookmarks[a.id]}
              onSelect={onSelect}
              onBookmark={onBookmark}
            />
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={5} className="muted">
                No articles match the filter
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
