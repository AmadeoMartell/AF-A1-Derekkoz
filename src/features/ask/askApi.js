export const askApi = (client) => ({
  ask: (question) => client.post('/ask', { question }),
})
