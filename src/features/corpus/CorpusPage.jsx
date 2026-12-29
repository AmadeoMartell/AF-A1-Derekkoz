import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Outlet, useMatch } from 'react-router'
import { useUrlFilters } from '../../shared/hooks/useUrlFilters'
import { AsyncView } from '../../shared/ui/AsyncView'
import { selectSettings } from '../settings'
import { CorpusFilters } from './CorpusFilters'
import { searchCorpus, selectCorpus, toggleBookmark, toQuery } from './corpusSlice'
import { CorpusStats } from './CorpusStats'
import { CorpusTable } from './CorpusTable'

const DEFAULTS = { q: '', act: '', status: '', bookmarked: '', sort: 'id', dir: 'asc' }
const NO_ACTS = []

export function CorpusPage() {
  const dispatch = useDispatch()
  const { result, status, error, bookmarks } = useSelector(selectCorpus)
  const { searchDelay } = useSelector(selectSettings)
  const { filter, setFilter, reset, resetKey } = useUrlFilters(DEFAULTS)
  const selectedId = Number(useMatch('/corpus/:articleId/*')?.params.articleId)
  const query = toQuery(filter, bookmarks)

  useEffect(() => {
    const request = dispatch(searchCorpus({ query }))
    return () => request.abort()
  }, [dispatch, query])

  const reload = useCallback(() => dispatch(searchCorpus({ query, force: true })), [dispatch, query])
  const onBookmark = useCallback((id) => dispatch(toggleBookmark(id)), [dispatch])
  const { sort, dir } = filter
  const onSort = useCallback(
    (key) => setFilter({ sort: key, dir: key === sort && dir === 'asc' ? 'desc' : 'asc' }),
    [setFilter, sort, dir],
  )

  return (
    <section>
      <div className="panel-head">
        <h2>Corpus explorer</h2>
        <button className="secondary" onClick={reload} disabled={status === 'loading'}>
          Reload
        </button>
      </div>
      <p className="muted">Articles of Kazakh legal acts used for retrieval. Search, filter, sort and bookmark them.</p>
      <CorpusFilters
        filter={filter}
        acts={result?.acts ?? NO_ACTS}
        delay={searchDelay}
        resetKey={resetKey}
        onChange={setFilter}
        onReset={reset}
      />
      <AsyncView status={status} error={error} onRetry={reload} hasData={!!result}>
        {result && (
          <>
            <CorpusStats stats={result.stats} />
            <div className="split corpus-split">
              <CorpusTable
                rows={result.items}
                query={filter.q}
                sort={sort}
                dir={dir}
                selectedId={selectedId}
                bookmarks={bookmarks}
                onBookmark={onBookmark}
                onSort={onSort}
              />
              <Outlet />
            </div>
          </>
        )}
      </AsyncView>
    </section>
  )
}
