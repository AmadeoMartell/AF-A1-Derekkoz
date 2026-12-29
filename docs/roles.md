# Roles and permissions

The list is defined on the server side of the mock API in `src/mocks/access.js`. The client receives `permissions` from `POST /auth/login` and `GET /me`.

| Permission | What it opens | Administrator | Manager | Regular User |
|---|---|---|---|---|
| `testset:review` | OK, edit and reject test questions | yes | yes | no |
| `experiments:read` | Experiments module | yes | yes | no |
| `users:manage` | Administration module: users and roles | yes | no | no |

| Module | URL | Administrator | Manager | Regular User | Guest |
|---|---|---|---|---|---|
| Dashboard | `/` | open | open | open | login |
| Corpus explorer | `/corpus`, `/corpus/:articleId` | open | open | open | login |
| Test set | `/testset`, `/testset/:questionId` | review | review | read only | login |
| Ask, notifications, profile, settings | `/ask`, … | open | open | open | login |
| Experiments | `/experiments` | open | open | 403 | login |
| Administration | `/admin/users`, `/admin/roles` | open | 403 | 403 | login |

| API request | Permission | No token | No permission |
|---|---|---|---|
| `GET /corpus`, `GET /testset`, `GET /dashboard`, … | signed in | 401 | |
| `PATCH /testset/:id` | `testset:review` | 401 | 403 |
| `GET /experiments` | `experiments:read` | 401 | 403 |
| `GET /users`, `GET /roles`, `PATCH /users/:id` | `users:manage` | 401 | 403 |

An administrator cannot change their own role (409).
