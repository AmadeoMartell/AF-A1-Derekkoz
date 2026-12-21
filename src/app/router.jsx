import { createBrowserRouter, Navigate } from 'react-router'
import { AskPage } from '../features/ask'
import { LoginPage, ProfilePage, RequireAuth } from '../features/auth'
import { CorpusPage } from '../features/corpus'
import { DashboardPage } from '../features/dashboard'
import { ExperimentsPage } from '../features/experiments'
import { NotificationsPage } from '../features/notifications'
import { SettingsPage } from '../features/settings'
import { TestsetPage } from '../features/testset'
import { Layout } from './Layout'
import { Root } from './Root'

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
