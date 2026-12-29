export const adminApi = (client) => ({
  users: (signal) => client.get('/users', signal),
  roles: (signal) => client.get('/roles', signal),
  setRole: (id, role) => client.patch(`/users/${id}`, { role }),
})
