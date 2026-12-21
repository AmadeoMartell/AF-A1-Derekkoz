import { useCallback, useEffect, useMemo } from 'react'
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

  const filtered = useMemo(() => filterArticles(items, filter, bookmarks), [items, filter, bookmarks])
  const rows = useMemo(() => sortArticles(filtered, sort), [filtered, sort])
  const stats = useMemo(() => computeStats(filtered), [filtered])
  const acts = useMemo(() => listActs(items), [items])
  const selected = useMemo(() => items.find((a) => a.id === selectedId), [items, selectedId])

  const reload = useCallback(() => dispatch(fetchCorpus({ force: true })), [dispatch])
  const onFilter = useCallback((patch) => dispatch(setFilter(patch)), [dispatch])
  const onSelect = useCallback((id) => dispatch(selectArticle(id)), [dispatch])
  const onBookmark = useCallback((id) => dispatch(toggleBookmark(id)), [dispatch])
  const onSort = useCallback((key) => dispatch(setSort(key)), [dispatch])

  return (
    <section>
      <div className="panel-head">
        <h2>Corpus explorer</h2>
        <button className="secondary" onClick={reload} disabled={status === 'loading'}>
          Reload
        </button>
      </div>
      <p className="muted">Articles of Kazakh legal acts used for retrieval. Search, filter, sort and bookmark them.</p>
      <AsyncView status={status} error={error} onRetry={reload} hasData={items.length > 0}>
        <CorpusStats stats={stats} />
        <CorpusFilters filter={filter} acts={acts} onChange={onFilter} />
        <div className="split corpus-split">
          <CorpusTable
            rows={rows}
            query={filter.query}
            sort={sort}
            selectedId={selectedId}
            bookmarks={bookmarks}
            onSelect={onSelect}
            onBookmark={onBookmark}
            onSort={onSort}
          />
          <ArticlePanel article={selected} bookmarked={!!bookmarks[selectedId]} onBookmark={onBookmark} />
        </div>
      </AsyncView>
    </section>
  )
}
