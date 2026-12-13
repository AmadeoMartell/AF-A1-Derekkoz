import { createSelector, createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoaded } from '../../shared/store/apiThunk'

export const fetchTestset = apiThunk('testset/fetch', (_, api) => api.testset.list(), {
  condition: notLoaded('testset'),
})

export const reviewQuestion = apiThunk('testset/review', ({ id, ...review }, api) => api.testset.review(id, review))

const reviewFields = ({ status, editedQuestion }) => ({ status, editedQuestion })

const testsetSlice = createSlice({
  name: 'testset',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    filter: { corpus: 'all', status: 'all', query: '' },
    selectedId: null,
    saving: {},
    backup: {},
  },
  reducers: {
    setFilter(s, a) {
      Object.assign(s.filter, a.payload)
    },
    selectQuestion(s, a) {
      s.selectedId = a.payload
    },
  },
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchTestset, (s, items) => {
      s.items = items
    })
      .addCase(reviewQuestion.pending, (s, a) => {
        const { id, ...review } = a.meta.arg
        const question = s.items.find((q) => q.id === id)
        s.backup[id] ??= reviewFields(question)
        Object.assign(question, { editedQuestion: '', ...review })
        s.saving[id] = true
      })
      .addCase(reviewQuestion.fulfilled, (s, a) => {
        const { id } = a.payload
        Object.assign(s.items.find((q) => q.id === id), a.payload)
        delete s.saving[id]
        delete s.backup[id]
      })
      .addCase(reviewQuestion.rejected, (s, a) => {
        const { id } = a.meta.arg
        Object.assign(s.items.find((q) => q.id === id), s.backup[id])
        delete s.saving[id]
        delete s.backup[id]
      }),
})

export const { setFilter, selectQuestion } = testsetSlice.actions

const selectItems = (s) => s.testset.items
export const selectTestset = (s) => s.testset
export const selectFilter = (s) => s.testset.filter

export const selectVisibleQuestions = createSelector([selectItems, selectFilter], (items, f) => {
  const query = f.query.trim().toLowerCase()
  return items.filter(
    (q) =>
      (f.corpus === 'all' || q.corpus === f.corpus) &&
      (f.status === 'all' || q.status === f.status) &&
      (!query || `${q.question} ${q.sourceTitle}`.toLowerCase().includes(query)),
  )
})

export const selectSelectedQuestion = createSelector(
  [selectItems, (s) => s.testset.selectedId],
  (items, id) => items.find((q) => q.id === id) ?? null,
)

export const selectReviewCounts = createSelector([selectItems], (items) =>
  items.reduce((counts, q) => ({ ...counts, [q.status]: (counts[q.status] ?? 0) + 1 }), {}),
)

export default testsetSlice.reducer
