import { Suspense, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router'
import { logout, selectUser } from '../features/auth'
import { fetchNotifications, NotificationBell } from '../features/notifications'
import { fetchTestset, selectReviewCounts } from '../features/testset'
import { PageLoading } from '../shared/ui/PageLoading'

const LINKS = [
  ['/', 'Dashboard'],
  ['/testset', 'Test set review'],
  ['/corpus', 'Corpus explorer'],
  ['/experiments', 'Experiments'],
  ['/ask', 'Ask Derekköz'],
  ['/notifications', 'Notifications'],
  ['/profile', 'Profile'],
  ['/settings', 'Settings'],
]

export function Layout() {
  const user = useSelector(selectUser)
  const drafts = useSelector(selectReviewCounts).draft ?? 0
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchNotifications())
    dispatch(fetchTestset())
  }, [dispatch])

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          Derekköz
          <small>Research workbench</small>
        </div>
        <nav>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end>
              {label}
              {to === '/testset' && drafts > 0 && <span className="badge">{drafts}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <NotificationBell />
          <span className="user">{user.name}</span>
          <button className="secondary" onClick={() => dispatch(logout())}>
            Sign out
          </button>
        </header>
        <main className="content">
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
