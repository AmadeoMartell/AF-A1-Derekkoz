# Derekköz Workbench

Advanced Frontend, Assignment 2: performance profiling and optimization of a data-intensive page (built on top of Assignment 1, whose code is on `main`).

A single-page application for the master's thesis "Search and answer generation over Kazakh scientific and normative texts" (system name Derekköz). The researcher signs in, sees the state of the corpora and experiments, reviews the draft test set (OK / edit / reject), compares retrieval methods on charts, asks questions to the QA system and gets notifications.

The backend is mocked with Mock Service Worker (MSW): the service worker intercepts `fetch('/api/*')` in the browser, so the app runs without a server. The test set contains 60 real draft questions from the thesis data.

## Assignment 2: two versions

| Branch | What it is |
|---|---|
| `a2-initial` | Corpus explorer without optimizations: every row of 5000 rendered, inline callbacks, recalculation on every render, all pages and the dataset in the first load |
| `a2-optimized` | Optimized: `React.memo`, `useMemo`, `useCallback`, `react-window` list, `React.lazy` + `Suspense` routes, dataset loaded on demand |

The corpus explorer (`/corpus`) shows 5000 real articles of Kazakh legal acts from the thesis corpus (`src/mocks/data/corpus.json`).

```bash
git switch a2-initial && npm install && npm run build   # initial version
git switch a2-optimized && npm install && npm run build      # optimized version
```

`npm run build` also writes `dist/stats.html`, a treemap of the bundle (rollup-plugin-visualizer).

## Stack

| | |
|---|---|
| UI | React 19, Vite 8 |
| Routing | React Router 8 (data router, nested layout, auth guard) |
| Global state | Redux Toolkit 2 (slices, createAsyncThunk, listener middleware) |
| Dependency injection | thunk `extraArgument` + React Context (`ApiProvider` / `useApi`) |
| Mock API | MSW 3 |
| Lists | react-window 2 |
| Bundle analysis | rollup-plugin-visualizer |
| Tests | Vitest 5 |

## Run

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 and sign in with the demo account `researcher@derekkoz.kz` / `derekkoz` (prefilled on the login page).

Other scripts:

```bash
npm test          # unit tests (Vitest)
npm run build     # production build into dist/
npm run preview   # serve the build
npm run lint      # oxlint
```

The mock data lives in memory: a page reload resets the reviews.

## Project structure

```
src/
  main.jsx                  bootstrap: start MSW, create api client, services, store
  app/                      composition root
    services.js             DI container: one api object per feature
    store.js                configureStore, reset on logout, persistence
    listeners.js            cross-feature reactions (listener middleware)
    router.jsx              lazy routes (React.lazy) and auth guard
    Root.jsx, Layout.jsx    theme, sidebar, top bar
  features/                 independent modules, public API in index.js, pages loaded lazily
    auth/                   login, profile, RequireAuth
    dashboard/              summary cards and review progress
    corpus/                 corpus explorer: 5000 articles, search, sort, bookmarks
    testset/                test set review (optimistic update + rollback)
    experiments/            metric tables and bar chart
    ask/                    question answering with citations
    notifications/          bell, list, read state
    settings/               theme, mock latency, simulated errors
  shared/                   code that knows nothing about features
    api/                    fetch client, ApiContext + useApi
    hooks/useAsync.js       local async state
    store/apiThunk.js       async thunk helpers
    ui/                     AsyncView, BarChart, ReviewProgress
    storage.js              localStorage helpers
  mocks/                    MSW handlers, in-memory db, retrieval, data
docs/
  architecture.svg          architecture diagram
  review-flow.svg           data flow of one review
```

Each feature folder has the same parts: `*Api.js` (requests), `*Slice.js` (state and thunks), a container `*Page.jsx` that reads the store and dispatches actions, and presenter components that only get props. A feature never imports another feature; features talk through the store (`app/listeners.js`).

## Demonstrating the states

Settings page:

- **Mock API latency** (0 to 3000 ms) to see the loading and refreshing states;
- **Simulate API errors** to make every request except sign-in return HTTP 500: pages show an error with a Retry button, a review is rolled back and a notification explains why.

## Measurements

`perf/` holds the results used in the report:

- `bench.py` opens the corpus explorer in Chromium (Playwright, CPU slowed down 4x), types, selects, bookmarks, sorts and filters, and records the Event Timing durations of each interaction. Five runs, the median is saved.
- `bench-initial.json`, `bench-optimized.json`: results for the two builds.
- `lighthouse-initial.html`, `lighthouse-optimized.html`: Lighthouse reports for `/login` (mobile, DevTools throttling).

```bash
npm run build && npx vite preview --port 4173
python perf/bench.py http://localhost:4173 perf/bench-optimized.json 5
npx lighthouse http://localhost:4173/login --throttling-method=devtools --only-categories=performance
```
