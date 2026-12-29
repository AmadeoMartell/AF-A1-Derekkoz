import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk } from '../../shared/store/apiThunk'

export const searchCorpus = apiThunk('corpus/search', ({ query }, api, signal) => api.corpus.search(query, signal), {
  condition: ({ query, force }, { getState }) => {
    const { status, loadedQuery } = getState().corpus
    return force || status !== 'succeeded' || loadedQuery !== query
  },
})

const corpusSlice = createSlice({
  name: 'corpus',
  initialState: { result: null, loadedQuery: null, status: 'idle', error: null, bookmarks: {} },
  reducers: {
    toggleBookmark(s, a) {
      if (s.bookmarks[a.payload]) delete s.bookmarks[a.payload]
      else s.bookmarks[a.payload] = true
    },
  },
  extraReducers: (builder) =>
    addAsyncCases(builder, searchCorpus, (s, result, { query }) => {
      s.result = result
      s.loadedQuery = query
    }),
})

export const { toggleBookmark } = corpusSlice.actions
export const selectCorpus = (s) => s.corpus
export const selectBookmarks = (s) => s.corpus.bookmarks

export function toQuery(filter, bookmarks) {
  const params = new URLSearchParams(Object.entries(filter).filter(([key, value]) => value && key !== 'bookmarked'))
  if (filter.bookmarked) params.set('ids', Object.keys(bookmarks).join(','))
  return params.toString()
}

export default corpusSlice.reducer
