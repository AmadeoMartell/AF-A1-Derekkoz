import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { adminReducer } from '../features/admin'
import { authReducer, logout } from '../features/auth'
import { articleReducer, corpusReducer } from '../features/corpus'
import { dashboardReducer } from '../features/dashboard'
import { experimentsReducer } from '../features/experiments'
import { notificationsReducer } from '../features/notifications'
import { settingsReducer } from '../features/settings'
import { testsetReducer } from '../features/testset'
import { readJson, writeJson } from '../shared/storage'
import { listener } from './listeners'
import { sessionGuard } from './sessionGuard'

const appReducer = combineReducers({
  auth: authReducer,
  settings: settingsReducer,
  dashboard: dashboardReducer,
  testset: testsetReducer,
  corpus: corpusReducer,
  article: articleReducer,
  experiments: experimentsReducer,
  notifications: notificationsReducer,
  admin: adminReducer,
})

const rootReducer = (state, action) =>
  appReducer(logout.match(action) ? { auth: state.auth, settings: state.settings } : state, action)

const PERSISTED = {
  auth: ({ token }) => ({ token }),
  settings: (settings) => settings,
}

function loadState() {
  const state = {}
  for (const [key, pick] of Object.entries(PERSISTED)) {
    const saved = readJson(key)
    if (saved) state[key] = pick(saved)
  }
  return state
}

export function createStore(services) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: loadState(),
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: services } }).prepend(sessionGuard, listener.middleware),
  })
  store.subscribe(() => {
    for (const [key, pick] of Object.entries(PERSISTED)) writeJson(key, pick(store.getState()[key]))
  })
  return store
}
