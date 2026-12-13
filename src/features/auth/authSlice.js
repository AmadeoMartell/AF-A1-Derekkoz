import { createSlice } from '@reduxjs/toolkit'
import { apiThunk } from '../../shared/store/apiThunk'

export const login = apiThunk('auth/login', (credentials, api) => api.auth.login(credentials))
export const updateProfile = apiThunk('auth/updateProfile', (profile, api) => api.auth.updateProfile(profile))

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: null, user: null },
  reducers: {
    logout: () => ({ token: null, user: null }),
  },
  extraReducers: (builder) =>
    builder
      .addCase(login.fulfilled, (s, a) => a.payload)
      .addCase(updateProfile.fulfilled, (s, a) => {
        s.user = a.payload
      }),
})

export const { logout } = authSlice.actions
export const selectToken = (s) => s.auth.token
export const selectUser = (s) => s.auth.user
export default authSlice.reducer
