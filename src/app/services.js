import { adminApi } from '../features/admin'
import { askApi } from '../features/ask'
import { authApi } from '../features/auth'
import { corpusApi } from '../features/corpus'
import { dashboardApi } from '../features/dashboard'
import { experimentsApi } from '../features/experiments'
import { notificationsApi } from '../features/notifications'
import { testsetApi } from '../features/testset'

export const createServices = (client) => ({
  auth: authApi(client),
  dashboard: dashboardApi(client),
  testset: testsetApi(client),
  corpus: corpusApi(client),
  experiments: experimentsApi(client),
  notifications: notificationsApi(client),
  ask: askApi(client),
  admin: adminApi(client),
})
