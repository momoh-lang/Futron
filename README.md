# FUTRON

**THE FUTURE. ALL IN ONE.**

FUTRON is a multilingual workspace platform bringing AI, development, creativity, learning, marketplace, and automation into one product experience.

## Current foundation

- React 19, TypeScript, and Vite.
- Arabic-first RTL and English LTR interface.
- Responsive landing page, interactive workflow showcase, and workspace preview.
- Dark and light themes.
- Supabase Auth client integration for email/password, password reset, Google, and Apple OAuth flows.
- Shared auth session provider and account modal.
- Supabase schema and RLS migration files for profiles, workspaces, members, projects, files, and audit logs.
- Private workspace Storage bucket policies.
- Cloudflare Worker health endpoint with origin-based CORS.
- Node.js unit tests for Worker routes and CORS.

## Current limitations

The frontend is connected to the Supabase project URL and publishable key. Authentication has been implemented in the client but has not yet been verified end-to-end with a real signup/login. Google and Apple require provider credentials and redirect URLs in Supabase.

The database migration files are committed but **have not been applied** to the hosted database. The Supabase database tools currently return a database credential authentication error, so the schema and RLS policies still need to be applied and verified.

The Cloudflare Worker is source code only and is not deployed. It currently exposes only `GET /health`; it does not yet proxy database operations or validate user JWTs.

Live AI models, agents, payments, subscriptions, and marketplace transactions are not active. The workspace prompt remains a visual preview.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Test and build

```bash
npm test
npm run build
```

## Deploy

- Frontend: Cloudflare Pages, build command `npm run build`, output directory `dist`.
- API health Worker: from `workers/api`, use Wrangler after setting the exact allowed production origin in `wrangler.toml`.

See [Cloudflare deployment](CLOUDFLARE_DEPLOY.md), [Foundation status](docs/FOUNDATION.md), and [Environment setup](docs/ENVIRONMENT.md).

## Project principles

- Never expose API secrets or service-role keys in browser code.
- Use publishable keys only in the frontend.
- Ask for confirmation before paid or irreversible actions.
- Clearly disclose usage limits and costs.
- Keep the free tier useful and avoid third-party advertising.
- Never represent demo features as production integrations.
