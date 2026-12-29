import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoading } from '../../shared/store/apiThunk'

export const login = apiThunk('auth/login', (credentials, api) => api.auth.login(credentials))
export const fetchMe = apiThunk('auth/fetchMe', (_, api) => api.auth.me(), { condition: notLoading('auth') })
export const updateProfile = apiThunk('auth/updateProfile', (profile, api) => api.auth.updateProfile(profile))

const initialState = { token: null, user: null, status: 'idle', error: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
  },
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchMe, (s, user) => {
      s.user = user
    })
      .addCase(login.fulfilled, (_, a) => ({ ...initialState, ...a.payload }))
      .addCase(updateProfile.fulfilled, (s, a) => {
        s.user = a.payload
      }),
})

export const { logout } = authSlice.actions
export const selectAuth = (s) => s.auth
export const selectToken = (s) => s.auth.token
export const selectUser = (s) => s.auth.user
export const selectCan = (permission) => (s) => !permission || !!s.auth.user?.permissions.includes(permission)
export default authSlice.reducer
