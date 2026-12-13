import { createAsyncThunk } from '@reduxjs/toolkit'

export const apiThunk = (type, call, options) =>
  createAsyncThunk(
    type,
    async (arg, { extra, rejectWithValue }) => {
      try {
        return await call(arg, extra)
      } catch (e) {
        return rejectWithValue({ status: e.status ?? 0, message: e.message })
      }
    },
    options,
  )

export const addAsyncCases = (builder, thunk, onFulfilled) =>
  builder
    .addCase(thunk.pending, (s) => {
      s.status = 'loading'
      s.error = null
    })
    .addCase(thunk.fulfilled, (s, a) => {
      s.status = 'succeeded'
      onFulfilled(s, a.payload)
    })
    .addCase(thunk.rejected, (s, a) => {
      s.status = 'failed'
      s.error = a.payload?.message ?? a.error.message
    })

export const notLoaded = (slice) => (arg, { getState }) =>
  arg?.force || !['loading', 'succeeded'].includes(getState()[slice].status)

export const notLoading = (slice) => (_, { getState }) => getState()[slice].status !== 'loading'
