# tradesync.client

React + TypeScript frontend for TradeSync, built with Vite.

- `npm run dev` starts the dev server on http://localhost:5173.
- Requests to `/api/*` are proxied to the API at http://localhost:5104 (see `vite.config.ts`).
  Set `TRADESYNC_API_URL` to point somewhere else.
- `npm run build` type-checks and writes a production build to `dist/`.
