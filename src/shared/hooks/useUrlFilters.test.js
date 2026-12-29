import { expect, it } from 'vitest'
import { patchFilters, readFilters } from './useUrlFilters'

const defaults = { q: '', status: '', sort: 'id' }

it('reads filters from the query string and writes only changed ones', () => {
  const params = new URLSearchParams('q=su&sort=words')
  expect(readFilters(params, defaults)).toEqual({ q: 'su', status: '', sort: 'words' })
  expect(patchFilters(params, { status: 'draft' }, defaults).toString()).toBe('q=su&sort=words&status=draft')
  expect(patchFilters(params, defaults, defaults).toString()).toBe('')
})
