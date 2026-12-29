const collator = new Intl.Collator('kk')

const SORT_KEYS = ['id', 'act', 'title', 'words']

export function filterArticles(items, { q = '', act, status, ids }) {
  const text = q.trim().toLowerCase()
  const allowed = ids === undefined ? null : new Set(ids.split(',').map(Number))
  return items.filter(
    (a) =>
      (!act || a.act === act) &&
      (!status || a.status === status) &&
      (!allowed || allowed.has(a.id)) &&
      (!text || `${a.title} ${a.text}`.toLowerCase().includes(text)),
  )
}

export function sortArticles(items, sort, order) {
  const key = SORT_KEYS.includes(sort) ? sort : 'id'
  const dir = order === 'desc' ? -1 : 1
  const compare = typeof items[0]?.[key] === 'number' ? (x, y) => x[key] - y[key] : (x, y) => collator.compare(x[key], y[key])
  return [...items].sort((x, y) => dir * compare(x, y))
}

export function computeStats(items) {
  const acts = new Map()
  const terms = new Map()
  let words = 0
  let inForce = 0
  for (const a of items) {
    acts.set(a.act, (acts.get(a.act) ?? 0) + 1)
    words += a.words
    if (a.status === 'in_force') inForce++
    for (const w of a.text.toLowerCase().match(/[\p{L}]{6,}/gu) ?? []) terms.set(w, (terms.get(w) ?? 0) + 1)
  }
  const top = (map, n) => [...map].sort((x, y) => y[1] - x[1]).slice(0, n)
  return {
    total: items.length,
    inForce,
    repealed: items.length - inForce,
    avgWords: items.length ? Math.round(words / items.length) : 0,
    topActs: top(acts, 3),
    topTerms: top(terms, 8),
  }
}

export const listActs = (items) => [...new Set(items.map((a) => a.act))].sort(collator.compare)

export function searchArticles(items, params) {
  const found = filterArticles(items, params)
  return {
    items: sortArticles(found, params.sort, params.dir).map(({ id, act, title, status, words }) => ({ id, act, title, status, words })),
    stats: computeStats(found),
    acts: listActs(items),
  }
}
