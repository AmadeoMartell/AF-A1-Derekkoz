import { delay, http, HttpResponse } from 'msw'
import { findRole, PERMISSIONS, publicUser, ROLES } from './access'
import { searchArticles } from './corpusSearch'
import { experiments } from './data/experiments'
import { db } from './db'
import { answer } from './retrieval'

const STATUSES = ['draft', 'ok', 'edit', 'reject']

const json = (body, status = 200) => HttpResponse.json(body, { status })
const latency = (request) => Number(request.headers.get('X-Mock-Delay') ?? 400)
const loadCorpus = async () => (await import('./data/corpus.json')).default

async function gate(request, { isPublic, permission }) {
  await delay(latency(request))
  if (isPublic) return {}
  const user = db.users.find((u) => request.headers.get('Authorization') === `Bearer ${u.token}`)
  if (!user) return { denied: json({ message: 'Session expired, sign in again' }, 401) }
  if (permission && !findRole(user.role).permissions.includes(permission))
    return { denied: json({ message: `Permission "${permission}" is required` }, 403) }
  if (request.headers.get('X-Mock-Fail') === '1' && !request.url.endsWith('/api/me'))
    return { denied: json({ message: 'Internal server error, simulated in Settings' }, 500) }
  return { user }
}

const route = (method, path, resolver, access = {}) =>
  http[method](`*/api${path}`, async (ctx) => {
    const { denied, user } = await gate(ctx.request, access)
    return denied ?? resolver({ ...ctx, user })
  })

const reviewCounts = () => Object.fromEntries(STATUSES.map((s) => [s, db.testset.filter((q) => q.status === s).length]))

export const handlers = [
  route(
    'post',
    '/auth/login',
    async ({ request }) => {
      const { email, password } = await request.json()
      const user = db.users.find((u) => u.email === email && u.password === password)
      if (!user) return json({ message: 'Invalid email or password' }, 401)
      return json({ token: user.token, user: publicUser(user) })
    },
    { isPublic: true },
  ),

  route('get', '/me', ({ user }) => json(publicUser(user))),

  route('patch', '/me', async ({ request, user }) => {
    const { name, affiliation, topic } = await request.json()
    if (!name?.trim()) return json({ message: 'Full name is required' }, 422)
    Object.assign(user, { name: name.trim(), affiliation, topic })
    return json(publicUser(user))
  }),

  route('get', '/dashboard', () =>
    json({
      corpora: [
        { name: 'Legal corpus', documents: 12277, unit: 'articles of 41 legal acts' },
        { name: 'Science corpus', documents: 9500, unit: 'abstracts of Kazakh papers' },
      ],
      review: reviewCounts(),
      retrieval: { ndcg: 0.824, method: 'Derekköz hybrid', queries: 'Cyrillic queries' },
      citationAccuracy: 0.902,
      deadline: { title: 'IEEE DG 2027 paper submission', date: '17 December 2026' },
    }),
  ),

  route('get', '/testset', () => json(db.testset)),

  route('patch', '/testset/:id', async ({ params, request }) => {
    const question = db.testset.find((q) => q.id === Number(params.id))
    if (!question) return json({ message: 'Question not found' }, 404)
    const { status, editedQuestion = '' } = await request.json()
    if (!STATUSES.includes(status)) return json({ message: `Unknown status "${status}"` }, 422)
    if (status === 'edit' && !editedQuestion.trim()) return json({ message: 'Edited question is empty' }, 422)
    Object.assign(question, { status, editedQuestion: status === 'edit' ? editedQuestion.trim() : '' })
    return json(question)
  }, { permission: 'testset:review' }),

  route('get', '/corpus', async ({ request }) => {
    const params = Object.fromEntries(new URL(request.url).searchParams)
    const items = await loadCorpus()
    if (params.q?.trim().length <= 3) await delay(latency(request) * 2)
    return json(searchArticles(items, params))
  }),

  route('get', '/corpus/:id', async ({ params }) => {
    const article = (await loadCorpus()).find((a) => a.id === Number(params.id))
    if (!article) return json({ message: `Article ${params.id} not found` }, 404)
    const questions = db.testset.filter((q) => q.sourceId === article.docId).map(({ id, question }) => ({ id, question }))
    return json({ ...article, questions })
  }),

  route('get', '/experiments', () => json(experiments), { permission: 'experiments:read' }),

  route('get', '/users', () => json(db.users.map(publicUser)), { permission: 'users:manage' }),

  route('get', '/roles', () => json({ roles: ROLES, permissions: PERMISSIONS }), { permission: 'users:manage' }),

  route('patch', '/users/:id', async ({ params, request, user }) => {
    const target = db.users.find((u) => u.id === Number(params.id))
    if (!target) return json({ message: 'User not found' }, 404)
    const { role } = await request.json()
    if (!findRole(role)) return json({ message: `Unknown role "${role}"` }, 422)
    if (target === user) return json({ message: 'You cannot change your own role' }, 409)
    target.role = role
    return json(publicUser(target))
  }, { permission: 'users:manage' }),

  route('get', '/notifications', () => json(db.notifications)),

  route('post', '/ask', async ({ request }) => {
    const { question } = await request.json()
    if (!question?.trim()) return json({ message: 'Question is empty' }, 422)
    return json(answer(db.testset, question))
  }),
]
