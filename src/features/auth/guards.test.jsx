import { configureStore } from '@reduxjs/toolkit'
import { renderToString } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { ROLES } from '../../mocks/access'
import authReducer from './authSlice'
import { RequireAuth } from './RequireAuth'
import { RequirePermission } from './RequirePermission'

function open(role) {
  const { label, permissions } = ROLES.find((r) => r.id === role) ?? {}
  const auth = role ? { token: 't', user: { roleLabel: label, permissions } } : { token: null, user: null }
  const store = configureStore({ reducer: { auth: authReducer }, preloadedState: { auth } })
  return renderToString(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route element={<RequireAuth />}>
            <Route element={<RequirePermission permission="users:manage" />}>
              <Route path="/admin" element={<p>secret page</p>} />
            </Route>
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('route guards', () => {
  it('opens the page for a role with the permission', () => {
    expect(open('admin')).toContain('secret page')
  })

  it.each(['manager', 'user'])('shows 403 to %s and does not render the page', (role) => {
    expect(open(role)).toContain('403')
    expect(open(role)).not.toContain('secret page')
  })

  it('renders nothing for a guest', () => {
    expect(open(null)).toBe('')
  })
})
