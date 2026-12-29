import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import corpus, { searchCorpus, toQuery } from './corpusSlice'

function setup() {
  const calls = []
  const search = (query, signal) =>
    new Promise((resolve, reject) => {
      calls.push({ query, signal, resolve: () => resolve({ found: query }), reject })
    })
  const reducer = combineReducers({ corpus })
  const store = configureStore({
    reducer: (state, action) => reducer(action.type === 'reset' ? undefined : state, action),
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: { corpus: { search } } } }),
  })
  return { store, calls, state: () => store.getState().corpus }
}

describe('corpus search: race conditions and extra requests', () => {
  it('ignores a slow response of the previous query', async () => {
    const { store, calls, state } = setup()
    const first = store.dispatch(searchCorpus({ query: 'q=first' }))
    const second = store.dispatch(searchCorpus({ query: 'q=second' }))
    calls[1].resolve()
    await second
    calls[0].resolve()
    await first
    expect(state().result).toEqual({ found: 'q=second' })
    expect(state().loadedQuery).toBe('q=second')
  })

  it('cancels the HTTP request on abort and shows no error', async () => {
    const { store, calls, state } = setup()
    const request = store.dispatch(searchCorpus({ query: 'q=a' }))
    request.abort()
    await request
    expect(calls[0].signal.aborted).toBe(true)
    expect(state()).toMatchObject({ status: 'idle', error: null })
  })

  it('does not repeat a request that is already loaded', async () => {
    const { store, calls } = setup()
    const first = store.dispatch(searchCorpus({ query: 'q=a' }))
    calls[0].resolve()
    await first
    await store.dispatch(searchCorpus({ query: 'q=a' }))
    expect(calls).toHaveLength(1)
    store.dispatch(searchCorpus({ query: 'q=a', force: true }))
    expect(calls).toHaveLength(2)
  })

  it('ignores a response that comes after sign out', async () => {
    const { store, calls, state } = setup()
    const request = store.dispatch(searchCorpus({ query: 'q=a' }))
    store.dispatch({ type: 'reset' })
    calls[0].resolve()
    await request
    expect(state().result).toBeNull()
  })

  it('keeps the old result and shows the message when the request fails', async () => {
    const { store, calls, state } = setup()
    const first = store.dispatch(searchCorpus({ query: 'q=a' }))
    calls[0].resolve()
    await first
    const second = store.dispatch(searchCorpus({ query: 'q=b' }))
    calls[1].reject(Object.assign(new Error('Server error'), { status: 500 }))
    await second
    expect(state()).toMatchObject({ status: 'failed', error: 'Server error', result: { found: 'q=a' } })
  })

  it('builds the request from the URL filters', () => {
    expect(toQuery({ q: 'жер', act: '', bookmarked: '' }, {})).toBe(new URLSearchParams({ q: 'жер' }).toString())
    expect(toQuery({ q: '', bookmarked: '1' }, { 3: true, 7: true })).toBe('ids=3%2C7')
  })
})
