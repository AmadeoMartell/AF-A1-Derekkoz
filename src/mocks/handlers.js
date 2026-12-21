import { delay, http, HttpResponse } from 'msw'
import { experiments } from './data/experiments'
import { db, DEMO, TOKEN } from './db'
import { answer } from './retrieval'

const STATUSES = ['draft', 'ok', 'edit', 'reject']

const json = (body, status = 200) => HttpResponse.json(body, { status })

async function gate(request, isPublic) {
  await delay(Number(request.headers.get('X-Mock-Delay') ?? 400))
  if (isPublic) return null
  if (request.headers.get('X-Mock-Fail') === '1') return json({ message: 'Internal server error, simulated in Settings' }, 500)
  if (request.headers.get('Authorization') !== `Bearer ${TOKEN}`) return json({ message: 'Session expired, sign in again' }, 401)
  return null
}

const route = (method, path, resolver, isPublic = false) =>
  http[method](`/api${path}`, async (ctx) => (await gate(ctx.request, isPublic)) ?? resolver(ctx))

const reviewCounts = () => Object.fromEntries(STATUSES.map((s) => [s, db.testset.filter((q) => q.status === s).length]))

export const handlers = [
  route(
    'post',
    '/auth/login',
    async ({ request }) => {
      const { email, password } = await request.json()
      if (email !== DEMO.email || password !== DEMO.password) return json({ message: 'Invalid email or password' }, 401)
      return json({ token: TOKEN, user: db.user })
    },
    true,
  ),

  route('patch', '/me', async ({ request }) => {
    const { name, affiliation, topic } = await request.json()
    if (!name?.trim()) return json({ message: 'Full name is required' }, 422)
    Object.assign(db.user, { name: name.trim(), affiliation, topic })
    return json(db.user)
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
  }),

  route('get', '/corpus', async () => json((await import('./data/corpus.json')).default)),

  route('get', '/experiments', () => json(experiments)),

  route('get', '/notifications', () => json(db.notifications)),

  route('post', '/ask', async ({ request }) => {
    const { question } = await request.json()
    if (!question?.trim()) return json({ message: 'Question is empty' }, 422)
    return json(answer(db.testset, question))
  }),
]
