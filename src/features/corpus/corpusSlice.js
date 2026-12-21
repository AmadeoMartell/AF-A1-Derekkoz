import { createSlice } from '@reduxjs/toolkit'
import { addAsyncCases, apiThunk, notLoaded } from '../../shared/store/apiThunk'

export const fetchCorpus = apiThunk('corpus/fetch', (_, api) => api.corpus.list(), {
  condition: notLoaded('corpus'),
})

const corpusSlice = createSlice({
  name: 'corpus',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    filter: { query: '', act: 'all', status: 'all', bookmarked: false },
    sort: { key: 'id', dir: 1 },
    selectedId: null,
    bookmarks: {},
  },
  reducers: {
    setFilter(s, a) {
      Object.assign(s.filter, a.payload)
    },
    setSort(s, a) {
      s.sort = s.sort.key === a.payload ? { key: a.payload, dir: -s.sort.dir } : { key: a.payload, dir: 1 }
    },
    selectArticle(s, a) {
      s.selectedId = a.payload
    },
    toggleBookmark(s, a) {
      if (s.bookmarks[a.payload]) delete s.bookmarks[a.payload]
      else s.bookmarks[a.payload] = true
    },
  },
  extraReducers: (builder) =>
    addAsyncCases(builder, fetchCorpus, (s, items) => {
      s.items = items
    }),
})

export const { setFilter, setSort, selectArticle, toggleBookmark } = corpusSlice.actions
export const selectCorpus = (s) => s.corpus
export default corpusSlice.reducer
