import { createSlice, nanoid } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoaded } from '../../shared/store/apiThunk'

export const fetchNotifications = apiThunk('notifications/fetch', (_, api) => api.notifications.list(), {
  condition: notLoaded('notifications'),
})

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    notify: {
      reducer(s, a) {
        s.items.unshift(a.payload)
      },
      prepare: ({ text, kind = 'info' }) => ({
        payload: { id: nanoid(), text, kind, read: false, createdAt: new Date().toISOString() },
      }),
    },
    markRead(s, a) {
      const item = s.items.find((n) => n.id === a.payload)
      if (item) item.read = true
    },
    markAllRead(s) {
      s.items.forEach((n) => {
        n.read = true
      })
    },
  },
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchNotifications, (s, items) => {
      s.items.push(...items)
    }),
})

export const { notify, markRead, markAllRead } = notificationsSlice.actions
export const selectNotifications = (s) => s.notifications
export const selectUnreadCount = (s) => s.notifications.items.filter((n) => !n.read).length
export default notificationsSlice.reducer
