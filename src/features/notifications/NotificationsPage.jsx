import { useDispatch, useSelector } from 'react-redux'
import { AsyncView } from '../../shared/ui/AsyncView'
import { fetchNotifications, markAllRead, markRead, selectNotifications } from './notificationsSlice'

const time = (iso) => new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

export function NotificationsPage() {
  const { items, status, error } = useSelector(selectNotifications)
  const dispatch = useDispatch()

  return (
    <section>
      <div className="panel-head">
        <h2>Notifications</h2>
        <button className="secondary" onClick={() => dispatch(markAllRead())} disabled={!items.some((n) => !n.read)}>
          Mark all as read
        </button>
      </div>
      <AsyncView status={status} error={error} onRetry={() => dispatch(fetchNotifications())} hasData>
        <ul className="panel notifications">
          {items.map((n) => (
            <li key={n.id} className={`${n.kind} ${n.read ? 'read' : 'unread'}`} onClick={() => dispatch(markRead(n.id))}>
              <span>{n.text}</span>
              <time className="muted">{time(n.createdAt)}</time>
            </li>
          ))}
          {items.length === 0 && <li className="muted">No notifications</li>}
        </ul>
      </AsyncView>
    </section>
  )
}
