import { describe, expect, it } from 'vitest'
import { computeStats, filterArticles, listActs, searchArticles, sortArticles } from './corpusSearch'

const items = [
  { id: 1, act: 'Еңбек кодексі', title: '1-бап. Жұмыскер', status: 'in_force', words: 10, text: 'жұмыскер жұмыс беруші' },
  { id: 2, act: 'Жер кодексі', title: '2-бап. Жер қоры', status: 'repealed', words: 30, text: 'жер учаскесі жер қоры' },
  { id: 3, act: 'Жер кодексі', title: '3-бап. Жер учаскесі', status: 'in_force', words: 20, text: 'учаскесі меншік' },
]

describe('corpus data', () => {
  it('filters by act, status, query and bookmarks', () => {
    expect(filterArticles(items, { act: 'Жер кодексі' }).map((a) => a.id)).toEqual([2, 3])
    expect(filterArticles(items, { status: 'repealed' }).map((a) => a.id)).toEqual([2])
    expect(filterArticles(items, { q: ' УЧАСКЕСІ ' }).map((a) => a.id)).toEqual([2, 3])
    expect(filterArticles(items, { ids: '3' }).map((a) => a.id)).toEqual([3])
    expect(filterArticles(items, { ids: '' })).toEqual([])
  })

  it('sorts numbers and Kazakh text in both directions', () => {
    expect(sortArticles(items, 'words', 'desc').map((a) => a.id)).toEqual([2, 3, 1])
    expect(sortArticles(items, 'act', 'asc').map((a) => a.act)).toEqual(['Еңбек кодексі', 'Жер кодексі', 'Жер кодексі'])
    expect(items.map((a) => a.id)).toEqual([1, 2, 3])
  })

  it('ignores an unknown sort key from the URL and does not send the text', () => {
    const result = searchArticles(items, { sort: 'password', dir: 'asc' })
    expect(result.items.map((a) => a.id)).toEqual([1, 2, 3])
    expect(result.items[0]).not.toHaveProperty('text')
  })

  it('computes stats and the act list', () => {
    const s = computeStats(items)
    expect(s).toMatchObject({ total: 3, inForce: 2, repealed: 1, avgWords: 20 })
    expect(s.topActs[0]).toEqual(['Жер кодексі', 2])
    expect(s.topTerms[0]).toEqual(['учаскесі', 2])
    expect(listActs(items)).toEqual(['Еңбек кодексі', 'Жер кодексі'])
  })
})
