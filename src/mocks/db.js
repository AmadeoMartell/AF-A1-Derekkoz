import testset from './data/testset.json'

export const DEMO = { email: 'researcher@derekkoz.kz', password: 'derekkoz' }
export const TOKEN = 'demo-token-derekkoz'

export const db = {
  user: {
    email: DEMO.email,
    name: 'Medeu Ametay',
    affiliation: 'Astana IT University, CSE-2605M',
    topic: 'Search and answer generation over Kazakh scientific and normative texts',
  },
  testset: structuredClone(testset),
  notifications: [
    { id: 'n1', kind: 'info', read: false, createdAt: '2026-12-02T03:10:00Z', text: 'Draft test set generated: 330 legal and 198 science questions' },
    { id: 'n2', kind: 'warning', read: false, createdAt: '2026-12-10T09:00:00Z', text: 'IEEE DG 2027: paper submission closes on 17 December 2026' },
    { id: 'n3', kind: 'info', read: true, createdAt: '2026-11-30T16:00:00Z', text: 'Local LLM (Gyro) is offline, answer generation uses cached results' },
  ],
}
