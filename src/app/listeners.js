import { createListenerMiddleware, isRejectedWithValue } from '@reduxjs/toolkit'
import { setRole } from '../features/admin'
import { login, logout } from '../features/auth'
import { notify } from '../features/notifications'
import { reviewQuestion } from '../features/testset'

export const listener = createListenerMiddleware()

listener.startListening({
  actionCreator: reviewQuestion.fulfilled,
  effect: ({ payload }, api) => api.dispatch(notify({ text: `Question #${payload.id} marked "${payload.status}"` })),
})

listener.startListening({
  actionCreator: reviewQuestion.rejected,
  effect: ({ meta, payload }, api) =>
    api.dispatch(notify({ kind: 'error', text: `Review of question #${meta.arg.id} failed (${payload.message}). The change was rolled back.` })),
})

listener.startListening({
  actionCreator: login.fulfilled,
  effect: ({ payload }, api) => api.dispatch(notify({ text: `Signed in as ${payload.user.name}` })),
})

listener.startListening({
  actionCreator: setRole.fulfilled,
  effect: ({ payload }, api) => api.dispatch(notify({ text: `${payload.name} is now ${payload.roleLabel}` })),
})

listener.startListening({
  predicate: (action) => isRejectedWithValue(action) && action.payload.status === 401 && !login.rejected.match(action),
  effect: (_, api) => api.dispatch(logout()),
})
