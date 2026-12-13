import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoaded } from '../../shared/store/apiThunk'

export const fetchExperiments = apiThunk('experiments/fetch', (_, api) => api.experiments.results(), {
  condition: notLoaded('experiments'),
})

const experimentsSlice = createSlice({
  name: 'experiments',
  initialState: { data: null, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchExperiments, (s, data) => {
      s.data = data
    }),
})

export const selectExperiments = (s) => s.experiments
export default experimentsSlice.reducer
