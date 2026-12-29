import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk } from '../../shared/store/apiThunk'

export const fetchArticle = apiThunk('article/fetch', ({ id }, api, signal) => api.corpus.article(id, signal), {
  condition: ({ id }, { getState }) => !Object.hasOwn(getState().article.byId, id),
})

const articleSlice = createSlice({
  name: 'article',
  initialState: { byId: {}, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchArticle, (s, article, { id }) => {
      s.byId[id] = article
    }),
})

export const selectArticle = (id) => (s) => (Object.hasOwn(s.article.byId, id) ? s.article.byId[id] : undefined)
export const selectArticleRequest = (s) => s.article
export default articleSlice.reducer
