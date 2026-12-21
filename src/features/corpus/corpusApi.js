export const corpusApi = (client) => ({
  list: () => client.get('/corpus'),
})
