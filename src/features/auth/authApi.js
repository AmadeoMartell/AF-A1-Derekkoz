export const authApi = (client) => ({
  login: (credentials) => client.post('/auth/login', credentials),
  updateProfile: (profile) => client.patch('/me', profile),
})
