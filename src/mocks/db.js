import testset from './data/testset.json'

const account = (id, role, name, email) => ({
  id,
  role,
  name,
  email,
  password: 'derekkoz',
  token: `demo-token-${id}`,
  affiliation: 'Astana IT University',
  topic: 'Search and answer generation over Kazakh scientific and normative texts',
})

export const db = {
  users: [
    account(1, 'admin', 'Medeu Ametay', 'admin@derekkoz.kz'),
    account(2, 'manager', 'Demo Manager', 'manager@derekkoz.kz'),
    account(3, 'user', 'Demo User', 'user@derekkoz.kz'),
    account(4, 'manager', 'Science corpus manager', 'science@derekkoz.kz'),
    account(5, 'user', 'Annotator 1', 'annotator1@derekkoz.kz'),
    account(6, 'user', 'Annotator 2', 'annotator2@derekkoz.kz'),
  ],
  testset: structuredClone(testset),
  notifications: [
    { id: 'n1', kind: 'info', read: false, createdAt: '2026-12-02T03:10:00Z', text: 'Draft test set generated: 330 legal and 198 science questions' },
    { id: 'n2', kind: 'warning', read: false, createdAt: '2026-12-10T09:00:00Z', text: 'IEEE DG 2027: paper submission closes on 17 December 2026' },
    { id: 'n3', kind: 'info', read: true, createdAt: '2026-11-30T16:00:00Z', text: 'Local LLM (Gyro) is offline, answer generation uses cached results' },
  ],
}
