export const experimentsApi = (client) => ({
  results: () => client.get('/experiments'),
})
