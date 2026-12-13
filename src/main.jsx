import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router'
import { createServices } from './app/services'
import { createStore } from './app/store'
import { router } from './app/router'
import { ApiContext } from './shared/api/ApiContext'
import { createApiClient } from './shared/api/client'
import './index.css'

const { worker } = await import('./mocks/browser')
await worker.start({ onUnhandledRequest: 'bypass' })

let store
const client = createApiClient({
  getHeaders: () => {
    const { auth, settings } = store.getState()
    return {
      ...(auth.token && { Authorization: `Bearer ${auth.token}` }),
      ...(settings.simulateErrors && { 'X-Mock-Fail': '1' }),
      'X-Mock-Delay': String(settings.latency),
    }
  },
})
const services = createServices(client)
store = createStore(services)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ApiContext value={services}>
        <RouterProvider router={router} />
      </ApiContext>
    </Provider>
  </StrictMode>,
)
