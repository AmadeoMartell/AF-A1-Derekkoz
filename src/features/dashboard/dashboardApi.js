export const dashboardApi = (client) => ({
  summary: () => client.get('/dashboard'),
})
