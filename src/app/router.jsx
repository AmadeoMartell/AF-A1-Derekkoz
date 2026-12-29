import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth, RequirePermission } from '../features/auth'
import { Placeholder } from '../shared/ui/Placeholder'
import { Layout } from './Layout'
import { NotFoundPage } from './NotFoundPage'
import { PageError } from './PageError'
import { Root } from './Root'

const page = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))

const LoginPage = page(() => import('../features/auth/LoginPage'), 'LoginPage')
const LogoutPage = page(() => import('../features/auth/LogoutPage'), 'LogoutPage')
const ProfilePage = page(() => import('../features/auth/ProfilePage'), 'ProfilePage')
const DashboardPage = page(() => import('../features/dashboard/DashboardPage'), 'DashboardPage')
const TestsetPage = page(() => import('../features/testset/TestsetPage'), 'TestsetPage')
const QuestionPage = page(() => import('../features/testset/QuestionPage'), 'QuestionPage')
const CorpusPage = page(() => import('../features/corpus/CorpusPage'), 'CorpusPage')
const ArticlePage = page(() => import('../features/corpus/ArticlePage'), 'ArticlePage')
const ArticleText = page(() => import('../features/corpus/ArticleText'), 'ArticleText')
const ArticleQuestions = page(() => import('../features/corpus/ArticleQuestions'), 'ArticleQuestions')
const ExperimentsPage = page(() => import('../features/experiments/ExperimentsPage'), 'ExperimentsPage')
const AskPage = page(() => import('../features/ask/AskPage'), 'AskPage')
const NotificationsPage = page(() => import('../features/notifications/NotificationsPage'), 'NotificationsPage')
const SettingsPage = page(() => import('../features/settings/SettingsPage'), 'SettingsPage')
const AdminPage = page(() => import('../features/admin/AdminPage'), 'AdminPage')
const UsersPage = page(() => import('../features/admin/UsersPage'), 'UsersPage')
const UserPage = page(() => import('../features/admin/UserPage'), 'UserPage')
const RolesPage = page(() => import('../features/admin/RolesPage'), 'RolesPage')

const pages = [
  { index: true, Component: DashboardPage },
  {
    path: 'corpus',
    Component: CorpusPage,
    children: [
      { index: true, element: <Placeholder>Select an article to see it.</Placeholder> },
      {
        path: ':articleId',
        Component: ArticlePage,
        children: [
          { index: true, Component: ArticleText },
          { path: 'questions', Component: ArticleQuestions },
        ],
      },
    ],
  },
  {
    path: 'testset',
    Component: TestsetPage,
    children: [
      { index: true, element: <Placeholder>Select a question to see it.</Placeholder> },
      { path: ':questionId', Component: QuestionPage },
    ],
  },
  { path: 'ask', Component: AskPage },
  { path: 'notifications', Component: NotificationsPage },
  { path: 'profile', Component: ProfilePage },
  { path: 'settings', Component: SettingsPage },
  {
    element: <RequirePermission permission="experiments:read" />,
    children: [{ path: 'experiments', Component: ExperimentsPage }],
  },
  {
    element: <RequirePermission permission="users:manage" />,
    children: [
      {
        path: 'admin',
        Component: AdminPage,
        children: [
          { index: true, element: <Navigate to="/admin/users" replace /> },
          {
            path: 'users',
            Component: UsersPage,
            children: [
              { index: true, element: <Placeholder>Select a user to change the role.</Placeholder> },
              { path: ':userId', Component: UserPage },
            ],
          },
          { path: 'roles', Component: RolesPage },
        ],
      },
    ],
  },
  { path: '*', Component: NotFoundPage },
]

export const router = createBrowserRouter([
  {
    Component: Root,
    ErrorBoundary: PageError,
    children: [
      { path: 'login', Component: LoginPage },
      { path: 'logout', Component: LogoutPage },
      {
        Component: RequireAuth,
        children: [{ Component: Layout, children: [{ ErrorBoundary: PageError, children: pages }] }],
      },
    ],
  },
])
