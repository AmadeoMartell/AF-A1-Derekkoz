export const testsetApi = (client) => ({
  list: () => client.get('/testset'),
  review: (id, review) => client.patch(`/testset/${id}`, review),
})
