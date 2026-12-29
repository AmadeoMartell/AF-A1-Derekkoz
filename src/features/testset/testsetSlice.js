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
    saving: {},
    backup: {},
  },
  reducers: {},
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

const selectItems = (s) => s.testset.items
export const selectTestset = (s) => s.testset
export const selectQuestion = (id) => (s) => s.testset.items.find((q) => q.id === Number(id))

export function filterQuestions(items, { corpus, status, q }) {
  const text = q.trim().toLowerCase()
  return items.filter(
    (item) =>
      (!corpus || item.corpus === corpus) &&
      (!status || item.status === status) &&
      (!text || `${item.question} ${item.sourceTitle}`.toLowerCase().includes(text)),
  )
}

export const selectReviewCounts = createSelector([selectItems], (items) =>
  items.reduce((counts, q) => ({ ...counts, [q.status]: (counts[q.status] ?? 0) + 1 }), {}),
)

export default testsetSlice.reducer
