import { isPending } from '@reduxjs/toolkit'
import { logout } from '../features/auth'

export const sessionGuard = () => {
  const running = new Set()
  return (next) => (action) => {
    const requestId = action.meta?.requestId
    if (logout.match(action)) running.clear()
    if (isPending(action)) running.add(requestId)
    else if (requestId && !running.delete(requestId)) return action
    return next(action)
  }
}
