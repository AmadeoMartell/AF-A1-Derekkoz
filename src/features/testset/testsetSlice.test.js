import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import testset, { reviewQuestion, selectReviewCounts } from './testsetSlice'

function makeStore(review) {
  const initial = testset(undefined, { type: 'init' })
  return configureStore({
    reducer: { testset },
    preloadedState: {
      testset: { ...initial, status: 'succeeded', items: [{ id: 1, status: 'draft', editedQuestion: '' }] },
    },
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: { testset: { review } } } }),
  })
}

describe('testset review', () => {
  it('updates the status optimistically and keeps the server result', async () => {
    let respond
    const store = makeStore(() => new Promise((resolve) => (respond = resolve)))
    const done = store.dispatch(reviewQuestion({ id: 1, status: 'ok' }))
    expect(store.getState().testset.items[0].status).toBe('ok')
    expect(store.getState().testset.saving[1]).toBe(true)
    respond({ id: 1, status: 'ok', editedQuestion: '' })
    await done
    expect(store.getState().testset.saving).toEqual({})
    expect(selectReviewCounts(store.getState())).toEqual({ ok: 1 })
  })

  it('rolls the status back when the server fails', async () => {
    const store = makeStore(() => Promise.reject(Object.assign(new Error('Server error'), { status: 500 })))
    const action = await store.dispatch(reviewQuestion({ id: 1, status: 'reject' }))
    expect(action.payload).toEqual({ status: 500, message: 'Server error' })
    expect(store.getState().testset.items[0].status).toBe('draft')
    expect(store.getState().testset.backup).toEqual({})
  })
})
