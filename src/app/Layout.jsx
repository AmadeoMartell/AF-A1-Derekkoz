import { Suspense, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, Outlet, useNavigate } from 'react-router'
import { selectUser } from '../features/auth'
import { fetchNotifications, NotificationBell } from '../features/notifications'
import { fetchTestset, selectReviewCounts } from '../features/testset'
import { PageLoading } from '../shared/ui/PageLoading'
import { useLastSearch } from './useLastSearch'

const LINKS = [
  ['/', 'Dashboard'],
  ['/testset', 'Test set review'],
  ['/corpus', 'Corpus explorer'],
  ['/experiments', 'Experiments', 'experiments:read'],
  ['/ask', 'Ask Derekköz'],
  ['/notifications', 'Notifications'],
  ['/profile', 'Profile'],
  ['/settings', 'Settings'],
  ['/admin/users', 'Administration', 'users:manage'],
]

export function Layout() {
  const user = useSelector(selectUser)
  const drafts = useSelector(selectReviewCounts).draft ?? 0
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const lastSearch = useLastSearch()
  const canOpen = (permission) => !permission || user.permissions.includes(permission)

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
          {LINKS.filter(([, , permission]) => canOpen(permission)).map(([to, label]) => (
            <NavLink key={to} to={{ pathname: to, search: lastSearch(to) }} end={to === '/'}>
              {label}
              {to === '/testset' && drafts > 0 && canOpen('testset:review') && <span className="badge">{drafts}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <NotificationBell />
          <span className="user">
            {user.name} <span className={`role role-${user.role}`}>{user.roleLabel}</span>
          </span>
          <button className="secondary" onClick={() => navigate('/logout')}>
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
