import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth } from '../features/auth'
import { Layout } from './Layout'
import { Root } from './Root'

const page = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))

const LoginPage = page(() => import('../features/auth/LoginPage'), 'LoginPage')
const ProfilePage = page(() => import('../features/auth/ProfilePage'), 'ProfilePage')
const DashboardPage = page(() => import('../features/dashboard/DashboardPage'), 'DashboardPage')
const TestsetPage = page(() => import('../features/testset/TestsetPage'), 'TestsetPage')
const CorpusPage = page(() => import('../features/corpus/CorpusPage'), 'CorpusPage')
const ExperimentsPage = page(() => import('../features/experiments/ExperimentsPage'), 'ExperimentsPage')
const AskPage = page(() => import('../features/ask/AskPage'), 'AskPage')
const NotificationsPage = page(() => import('../features/notifications/NotificationsPage'), 'NotificationsPage')
const SettingsPage = page(() => import('../features/settings/SettingsPage'), 'SettingsPage')

export const router = createBrowserRouter([
  {
    Component: Root,
    children: [
      { path: '/login', Component: LoginPage },
      {
        Component: RequireAuth,
        children: [
          {
            Component: Layout,
            children: [
              { index: true, Component: DashboardPage },
              { path: 'testset', Component: TestsetPage },
              { path: 'corpus', Component: CorpusPage },
              { path: 'experiments', Component: ExperimentsPage },
              { path: 'ask', Component: AskPage },
              { path: 'notifications', Component: NotificationsPage },
              { path: 'profile', Component: ProfilePage },
              { path: 'settings', Component: SettingsPage },
            ],
          },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
