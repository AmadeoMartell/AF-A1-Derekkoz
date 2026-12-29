import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, Outlet, useLocation, useParams } from 'react-router'
import { AsyncView } from '../../shared/ui/AsyncView'
import { fetchArticle, selectArticle, selectArticleRequest } from './articleSlice'
import { selectBookmarks, toggleBookmark } from './corpusSlice'

export function ArticlePage() {
  const { articleId } = useParams()
  const { search } = useLocation()
  const dispatch = useDispatch()
  const article = useSelector(selectArticle(articleId))
  const { status, error } = useSelector(selectArticleRequest)
  const bookmarked = !!useSelector(selectBookmarks)[articleId]
  const load = useCallback(() => dispatch(fetchArticle({ id: articleId })), [dispatch, articleId])

  useEffect(() => {
    const request = load()
    return () => request.abort()
  }, [load])

  return (
    <aside className="panel review-panel">
      <AsyncView status={article ? 'succeeded' : status} error={error} onRetry={load} hasData={!!article}>
        {article && (
          <>
            <div className="panel-head">
              <h3>{article.title}</h3>
              <button className="secondary" onClick={() => dispatch(toggleBookmark(article.id))}>
                {bookmarked ? '★ Bookmarked' : '☆ Bookmark'}
              </button>
            </div>
            <nav className="tabs">
              <NavLink to={{ pathname: `/corpus/${articleId}`, search }} end>
                Article
              </NavLink>
              <NavLink to={{ pathname: `/corpus/${articleId}/questions`, search }}>Questions ({article.questions.length})</NavLink>
            </nav>
            <Outlet context={article} />
          </>
        )}
      </AsyncView>
    </aside>
  )
}
