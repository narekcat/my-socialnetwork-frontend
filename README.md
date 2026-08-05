# My Social Network — frontend

This repository is the direct continuation of Narek Vardzelyan's hand-written 2018 React and Redux learning project. Its Git history, original `master`/`develop` branches, and recovered uncommitted work have been preserved. The current application modernizes that codebase in place rather than presenting a newly scaffolded project as the original work.

## What it is now

The 2018 post CRUD prototype has evolved into a responsive social application with:

- account registration, login, logout, and cookie-backed session restoration;
- global and following feeds;
- post creation, editing, deletion, and cursor pagination;
- profiles, profile editing, and follow/unfollow behavior;
- comments and reactions;
- deliberate loading, empty, validation, and error states;
- accessible navigation, forms, focus states, responsive layouts, and reduced-motion support.

The UI uses React 19, Redux Toolkit with RTK Query, React Router, and Vite. It intentionally keeps the original concepts—`AddPost`, `PostList`, editable Posts, Redux async state, and API boundaries—while replacing the obsolete implementation after it was archived in Git.

## Run the full application locally

The application uses three local processes: MongoDB, the backend API, and the frontend development server. Start them in that order and leave the backend and frontend PowerShell windows open while using the application.

### Requirements and one-time pnpm setup

- Node.js 24 or newer
- pnpm 11.9.0
- MongoDB 8 locally, in Docker, or through MongoDB Atlas

Confirm Node and activate the package-manager version recorded by the project:

```powershell
node --version
corepack enable
corepack prepare pnpm@11.9.0 --activate
pnpm --version
```

If `pnpm --version` already reports pnpm 11, the Corepack commands can be skipped.

### 1. Start MongoDB

Use an already-running local MongoDB service, or create a persistent local instance with Docker:

```powershell
docker run --name my-socialnetwork-mongodb --publish 27017:27017 --volume my-socialnetwork-mongo-data:/data/db --detach mongo:8
```

That `docker run` command is only needed the first time. On later days, start the existing container with:

```powershell
docker start my-socialnetwork-mongodb
```

MongoDB Atlas also works. Put its connection string in the backend `.env` file as `MONGODB_URI`; never commit that file.

### 2. Start the backend

Open PowerShell in the sibling `my-socialnetwork-backend` directory:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
pnpm install --frozen-lockfile
pnpm dev
```

The backend should report `server.started` on port `3030`. In another PowerShell window, verify it before starting the UI:

```powershell
Invoke-RestMethod http://localhost:3030/api/v1/health
```

### 3. Start the frontend

Open another PowerShell window in `my-socialnetwork-frontend`:

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:5173`, register an account, and create the first post. Vite proxies `/api` to the backend at `http://localhost:3030`, so no frontend environment file is required for the normal local setup.

Press `Ctrl+C` in the frontend and backend terminals to stop them. A Docker-hosted database can be stopped separately with `docker stop my-socialnetwork-mongodb`; its named volume preserves the data.

### Troubleshooting

- If the backend reports `server.start_failed`, confirm MongoDB is running and check `MONGODB_URI` in the backend `.env`.
- If the health request works but the UI cannot load data, confirm the frontend is on port `5173`, the API is on `3030`, and `CLIENT_ORIGIN=http://localhost:5173`.
- If either port is occupied, stop the previous process before retrying. Changing ports also requires updating the Vite proxy or backend CORS setting.
- Use `pnpm install` again whenever `pnpm-lock.yaml` changes.

To verify a production frontend build locally:

```powershell
pnpm build
pnpm preview
```

## Quality checks

```bash
pnpm lint
pnpm test
pnpm build
```

## Architecture

- `src/app` — application shell and Redux store
- `src/services` — the typed-by-contract RTK Query API boundary
- `src/features/auth` — account entry flows
- `src/features/feed` — global and following feed composition
- `src/features/posts` — composer, post cards, editing, reactions, and comments
- `src/features/profile` — public profiles and settings
- `src/components` — shared layout and status primitives

The frontend sends credentials with same-origin requests. In development, Vite proxies API calls; in production, deploy it behind the same origin as the API or set `VITE_API_URL` and configure the backend's explicit CORS allowlist.

## Honest project history

The key historical stages remain visible in Git:

1. Create React App learning baseline.
2. Hand-written Redux and localStorage post CRUD.
3. Fake asynchronous API experiment from July 2018.
4. Recovered uncommitted thunk/loading/error work, preserved in 2026 without altering it.
5. Modernization branch that connects the real API and grows the prototype into a social product.

The separate `my-socialnetwork-old-mern.io` repository is a historical reference based primarily on Hashnode's public MERN Starter. Its boilerplate is not represented as Narek's original authorship.

## AI assistance

OpenAI Codex assisted with the 2026 preservation audit, migration implementation, testing, and documentation. Narek's original commits and recovered files remain identifiable in the repository history; modernization commits disclose AI assistance rather than rewriting or backdating authorship.

## Remaining product work

Before a public production launch, choose and integrate an email provider for verification and password recovery, add moderation/report-review operations, complete full-browser end-to-end tests against an isolated database, and conduct a deployment-specific security review.
