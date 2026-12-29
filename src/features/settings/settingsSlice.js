import { createSlice } from '@reduxjs/toolkit'

const settingsSlice = createSlice({
  name: 'settings',
  initialState: { theme: 'light', latency: 400, searchDelay: 300, simulateErrors: false },
  reducers: {
    updateSettings(s, a) {
      Object.assign(s, a.payload)
    },
  },
})

export const { updateSettings } = settingsSlice.actions
export const selectSettings = (s) => s.settings
export default settingsSlice.reducer
