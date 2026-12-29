# Derekköz Workbench

Advanced Frontend, Assignment 3: asynchronous data processing, nested routing and role-based access (built on top of Assignments 1 and 2).

A research data management system for the master's thesis "Search and answer generation over Kazakh scientific and normative texts" (system name Derekköz): a corpus of 5000 legal articles, a test set under review, experiments, question answering and user administration.

The backend is mocked with Mock Service Worker (MSW): the service worker intercepts `fetch('/api/*')` in the browser, so the app runs without a server.

| Branch | Assignment |
|---|---|
| `main` | 1. Modular architecture |
| `a2-initial`, `a2-optimized` | 2. Performance |
| `a3` | 3. Async data, routing, roles |

## Run

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 and choose a demo account. The password is `derekkoz`.

| Role | Email |
|---|---|
| Administrator | `admin@derekkoz.kz` |
| Manager | `manager@derekkoz.kz` |
| Regular User | `user@derekkoz.kz` |

```bash
npm test          # unit tests (Vitest)
npm run build     # production build into dist/
npm run preview   # serve the build
npm run lint      # oxlint

python e2e/check.py http://localhost:4173               # browser check of the build (Playwright for Python)
python e2e/check.py http://localhost:4173 roles         # only one part: roles, typing or flows
```

The mock data lives in memory: a page reload resets reviews and roles.

## Asynchronous data

![](docs/search-flow.svg)

- Every request is a `createAsyncThunk` created by `shared/store/apiThunk.js`; `addAsyncCases` keeps `status`, `error` and `requestId`.
- The corpus search is started by the URL: `SearchInput` waits 300 ms, writes `?q=`, `CorpusPage` dispatches `searchCorpus` and aborts the previous one.
- The mock API answers short queries (up to 3 letters) three times slower, so an old response can come after a new one.

## Routing

![](docs/routing.svg)

- `app/router.jsx` holds the route tree; pages are loaded with `React.lazy`.
- Filters live in the query string (`shared/hooks/useUrlFilters.js`), the selected item in the path.
- The filters are kept when a row is opened, when the user goes to another module and back, and after sign in.

## Roles

![](docs/access.svg)

Full specification: [docs/roles.md](docs/roles.md).

## Project structure

```
src/
  main.jsx                  bootstrap: start MSW, create api client, services, store
  app/                      store, services, listeners, router, layout, 404 and error pages
  features/
    auth/                   login, logout, profile, RequireAuth, RequirePermission, 403 page
    corpus/                 search, table, article with nested tabs
    testset/                question list and review
    admin/                  users, role change, permission table
    dashboard/ experiments/ ask/ notifications/ settings/
  shared/
    api/                    fetch client, ApiContext
    hooks/                  useAsync, useUrlFilters
    store/apiThunk.js       thunk and reducer helpers
    ui/                     AsyncView, SearchInput, Placeholder, charts
  mocks/                    MSW handlers, access rules, in-memory db, corpus search
docs/                       diagrams and role specification
e2e/check.py                roles, typing and navigation in a real browser
perf/                       measurements of Assignment 2
```

A feature can use `auth` and `settings`, but not other features; the rest of the communication goes through the store (`app/listeners.js`).

## Demonstrating the states

Settings page:

- **Mock API latency** (0 to 3000 ms) to see the loading state;
- **Search delay** 0 ms to see one request per letter, cancelled ones included, in the Network tab;
- **Simulate API errors** to see the error message with Retry.
