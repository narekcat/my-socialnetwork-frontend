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

## Run locally

Requirements:

- Node.js 24 or newer
- pnpm 11
- the backend running on `http://localhost:3030`

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Vite serves the app at `http://localhost:5173` and proxies `/api` to the local backend. Copy `.env.example` to `.env.local` only when a different API base URL is needed.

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
