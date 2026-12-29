export const corpusApi = (client) => ({
  search: (query, signal) => client.get(`/corpus?${query}`, signal),
  article: (id, signal) => client.get(`/corpus/${encodeURIComponent(id)}`, signal),
})
