export const authApi = (client) => ({
  login: (credentials) => client.post('/auth/login', credentials),
  me: () => client.get('/me'),
  updateProfile: (profile) => client.patch('/me', profile),
})
