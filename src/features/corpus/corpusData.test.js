import { describe, expect, it } from 'vitest'
import { computeStats, filterArticles, listActs, sortArticles } from './corpusData'

const items = [
  { id: 1, act: 'Еңбек кодексі', title: '1-бап. Жұмыскер', status: 'in_force', words: 10, text: 'жұмыскер жұмыс беруші' },
  { id: 2, act: 'Жер кодексі', title: '2-бап. Жер қоры', status: 'repealed', words: 30, text: 'жер учаскесі жер қоры' },
  { id: 3, act: 'Жер кодексі', title: '3-бап. Жер учаскесі', status: 'in_force', words: 20, text: 'учаскесі меншік' },
]
const all = { query: '', act: 'all', status: 'all', bookmarked: false }

describe('corpus data', () => {
  it('filters by act, status, query and bookmarks', () => {
    expect(filterArticles(items, { ...all, act: 'Жер кодексі' }, {}).map((a) => a.id)).toEqual([2, 3])
    expect(filterArticles(items, { ...all, status: 'repealed' }, {}).map((a) => a.id)).toEqual([2])
    expect(filterArticles(items, { ...all, query: ' УЧАСКЕСІ ' }, {}).map((a) => a.id)).toEqual([2, 3])
    expect(filterArticles(items, { ...all, bookmarked: true }, { 3: true }).map((a) => a.id)).toEqual([3])
  })

  it('sorts numbers and Kazakh text in both directions', () => {
    expect(sortArticles(items, { key: 'words', dir: -1 }).map((a) => a.id)).toEqual([2, 3, 1])
    expect(sortArticles(items, { key: 'act', dir: 1 }).map((a) => a.act)).toEqual(['Еңбек кодексі', 'Жер кодексі', 'Жер кодексі'])
    expect(items.map((a) => a.id)).toEqual([1, 2, 3])
  })

  it('computes stats and the act list', () => {
    const s = computeStats(items)
    expect(s).toMatchObject({ total: 3, inForce: 2, repealed: 1, avgWords: 20 })
    expect(s.topActs[0]).toEqual(['Жер кодексі', 2])
    expect(s.topTerms[0]).toEqual(['учаскесі', 2])
    expect(listActs(items)).toEqual(['Еңбек кодексі', 'Жер кодексі'])
  })
})
