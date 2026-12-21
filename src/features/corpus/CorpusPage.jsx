import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AsyncView } from '../../shared/ui/AsyncView'
import { ArticlePanel } from './ArticlePanel'
import { computeStats, filterArticles, listActs, sortArticles } from './corpusData'
import { CorpusFilters } from './CorpusFilters'
import { fetchCorpus, selectArticle, selectCorpus, setFilter, setSort, toggleBookmark } from './corpusSlice'
import { CorpusStats } from './CorpusStats'
import { CorpusTable } from './CorpusTable'

export function CorpusPage() {
  const dispatch = useDispatch()
  const { items, status, error, filter, sort, selectedId, bookmarks } = useSelector(selectCorpus)

  useEffect(() => {
    dispatch(fetchCorpus())
  }, [dispatch])

  const rows = sortArticles(filterArticles(items, filter, bookmarks), sort)
  const stats = computeStats(rows)
  const acts = listActs(items)
  const selected = items.find((a) => a.id === selectedId)

  return (
    <section>
      <div className="panel-head">
        <h2>Corpus explorer</h2>
        <button className="secondary" onClick={() => dispatch(fetchCorpus({ force: true }))} disabled={status === 'loading'}>
          Reload
        </button>
      </div>
      <p className="muted">Articles of Kazakh legal acts used for retrieval. Search, filter, sort and bookmark them.</p>
      <AsyncView status={status} error={error} onRetry={() => dispatch(fetchCorpus({ force: true }))} hasData={items.length > 0}>
        <CorpusStats stats={stats} />
        <CorpusFilters filter={filter} acts={acts} onChange={(patch) => dispatch(setFilter(patch))} />
        <div className="split corpus-split">
          <CorpusTable
            rows={rows}
            query={filter.query}
            sort={sort}
            selectedId={selectedId}
            bookmarks={bookmarks}
            onSelect={(id) => dispatch(selectArticle(id))}
            onBookmark={(id) => dispatch(toggleBookmark(id))}
            onSort={(key) => dispatch(setSort(key))}
          />
          <ArticlePanel article={selected} bookmarked={!!bookmarks[selectedId]} onBookmark={(id) => dispatch(toggleBookmark(id))} />
        </div>
      </AsyncView>
    </section>
  )
}
