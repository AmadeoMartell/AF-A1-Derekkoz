export const notificationsApi = (client) => ({
  list: () => client.get('/notifications'),
})
