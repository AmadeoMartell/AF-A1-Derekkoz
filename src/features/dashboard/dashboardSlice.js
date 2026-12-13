import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoading } from '../../shared/store/apiThunk'

export const fetchDashboard = apiThunk('dashboard/fetch', (_, api) => api.dashboard.summary(), {
  condition: notLoading('dashboard'),
})

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: { data: null, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchDashboard, (s, data) => {
      s.data = data
    }),
})

export const selectDashboard = (s) => s.dashboard
export default dashboardSlice.reducer
