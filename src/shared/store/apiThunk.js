import { createAsyncThunk } from '@reduxjs/toolkit'

export const apiThunk = (type, call, options) =>
  createAsyncThunk(
    type,
    async (arg, { extra, signal, rejectWithValue }) => {
      try {
        return await call(arg, extra, signal)
      } catch (e) {
        return rejectWithValue({ status: e.status ?? 0, message: e.message })
      }
    },
    options,
  )

const ifCurrent = (update) => (s, a) => {
  if (s.requestId === a.meta.requestId) update(s, a)
}

export const addAsyncCases = (builder, thunk, onFulfilled) =>
  builder
    .addCase(thunk.pending, (s, a) => {
      s.status = 'loading'
      s.error = null
      s.requestId = a.meta.requestId
    })
    .addCase(
      thunk.fulfilled,
      ifCurrent((s, a) => {
        s.status = 'succeeded'
        onFulfilled(s, a.payload, a.meta.arg)
      }),
    )
    .addCase(
      thunk.rejected,
      ifCurrent((s, a) => {
        s.status = a.meta.aborted ? 'idle' : 'failed'
        s.error = a.meta.aborted ? null : (a.payload?.message ?? a.error.message)
      }),
    )

export const notLoaded = (slice) => (arg, { getState }) =>
  arg?.force || !['loading', 'succeeded'].includes(getState()[slice].status)

export const notLoading = (slice) => (_, { getState }) => getState()[slice].status !== 'loading'
