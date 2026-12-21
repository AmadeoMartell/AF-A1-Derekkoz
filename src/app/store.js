import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { authReducer, logout } from '../features/auth'
import { corpusReducer } from '../features/corpus'
import { dashboardReducer } from '../features/dashboard'
import { experimentsReducer } from '../features/experiments'
import { notificationsReducer } from '../features/notifications'
import { settingsReducer } from '../features/settings'
import { testsetReducer } from '../features/testset'
import { readJson, writeJson } from '../shared/storage'
import { listener } from './listeners'

const appReducer = combineReducers({
  auth: authReducer,
  settings: settingsReducer,
  dashboard: dashboardReducer,
  testset: testsetReducer,
  corpus: corpusReducer,
  experiments: experimentsReducer,
  notifications: notificationsReducer,
})

const rootReducer = (state, action) =>
  appReducer(logout.match(action) ? { auth: state.auth, settings: state.settings } : state, action)

const PERSISTED = ['auth', 'settings']

export function createStore(services) {
  const preloadedState = Object.fromEntries(PERSISTED.map((key) => [key, readJson(key)]).filter(([, value]) => value))
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: services } }).prepend(listener.middleware),
  })
  store.subscribe(() => PERSISTED.forEach((key) => writeJson(key, store.getState()[key])))
  return store
}
