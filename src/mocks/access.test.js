import { getResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { db } from './db'
import { handlers } from './handlers'

const TOKENS = { guest: null, user: 'demo-token-3', manager: 'demo-token-2', admin: 'demo-token-1' }

async function call(role, method, path, body) {
  const response = await getResponse(
    handlers,
    new Request(`http://localhost/api${path}`, {
      method,
      headers: { 'X-Mock-Delay': '0', ...(TOKENS[role] && { Authorization: `Bearer ${TOKENS[role]}` }) },
      body: body && JSON.stringify(body),
    }),
  )
  return response.status
}

const RULES = [
  ['GET', '/corpus/1', undefined, { guest: 401, user: 200, manager: 200, admin: 200 }],
  ['GET', '/testset', undefined, { guest: 401, user: 200, manager: 200, admin: 200 }],
  ['PATCH', '/testset/1', { status: 'ok' }, { guest: 401, user: 403, manager: 200, admin: 200 }],
  ['GET', '/experiments', undefined, { guest: 401, user: 403, manager: 200, admin: 200 }],
  ['GET', '/users', undefined, { guest: 401, user: 403, manager: 403, admin: 200 }],
  ['PATCH', '/users/5', { role: 'manager' }, { guest: 401, user: 403, manager: 403, admin: 200 }],
]

describe('API access by role', () => {
  for (const [method, path, body, expected] of RULES) {
    it(`${method} ${path}: ${Object.entries(expected).map((e) => e.join(' ')).join(', ')}`, async () => {
      for (const [role, status] of Object.entries(expected)) expect([role, await call(role, method, path, body)]).toEqual([role, status])
    })
  }

  it('an administrator cannot change the own role, unknown roles are rejected', async () => {
    expect(await call('admin', 'PATCH', '/users/1', { role: 'user' })).toBe(409)
    expect(await call('admin', 'PATCH', '/users/5', { role: 'root' })).toBe(422)
    expect(db.users[0].role).toBe('admin')
  })
})
