import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoaded } from '../../shared/store/apiThunk'

export const fetchAdmin = apiThunk(
  'admin/fetch',
  async (_, api, signal) => {
    const [users, access] = await Promise.all([api.admin.users(signal), api.admin.roles(signal)])
    return { users, ...access }
  },
  { condition: notLoaded('admin') },
)

export const setRole = apiThunk('admin/setRole', ({ id, role }, api) => api.admin.setRole(id, role))

const adminSlice = createSlice({
  name: 'admin',
  initialState: { users: [], roles: [], permissions: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchAdmin, (s, data) => {
      Object.assign(s, data)
    }).addCase(setRole.fulfilled, (s, a) => {
      s.users = s.users.map((u) => (u.id === a.payload.id ? a.payload : u))
    }),
})

export const selectAdmin = (s) => s.admin
export default adminSlice.reducer
