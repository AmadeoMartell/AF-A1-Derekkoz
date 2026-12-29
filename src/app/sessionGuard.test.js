import { expect, it } from 'vitest'
import { setRole } from '../features/admin'
import { login, logout } from '../features/auth'
import { updateProfile } from '../features/auth/authSlice'
import { createStore } from './store'

const account = (name, permissions) => ({ token: name, user: { name, permissions } })

it('responses of the previous session change nothing after sign out', async () => {
  globalThis.localStorage = { getItem: () => null, setItem: () => {} }
  const late = []
  const wait = () => new Promise((resolve) => late.push(resolve))
  const accounts = [account('admin', ['users:manage']), account('user', [])]
  const store = createStore({
    auth: { login: async () => accounts.shift(), updateProfile: wait },
    admin: { setRole: wait },
  })

  await store.dispatch(login({}))
  const requests = [store.dispatch(updateProfile({})), store.dispatch(setRole({ id: 5, role: 'manager' }))]
  store.dispatch(logout())
  await store.dispatch(login({}))
  const before = store.getState()
  late[0]({ name: 'admin', permissions: ['users:manage'] })
  late[1]({ id: 5, name: 'Annotator 1', roleLabel: 'Manager' })
  await Promise.all(requests)

  expect(store.getState().auth.user).toEqual({ name: 'user', permissions: [] })
  expect(store.getState().notifications.items).toEqual(before.notifications.items)
})
