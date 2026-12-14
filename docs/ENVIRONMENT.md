# Environment configuration

## Frontend
Copy `.env.example` to `.env.local` for local development.

- `VITE_SUPABASE_URL`: Supabase project URL.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabase publishable key.

Only a publishable key belongs in the browser. Never place a Supabase secret/service-role key in a `VITE_*` variable or commit it to Git.

Set the same two values as build-time environment variables in the Cloudflare Pages project before rebuilding the site.

## Supabase Auth
Set the site's deployed URL and local development URL in Supabase Authentication URL Configuration. Enable Google and Apple only after their OAuth client credentials and redirect URLs are configured in the respective provider dashboards.

## Cloudflare Worker
From `workers/api`, deploy with Wrangler after reviewing `wrangler.toml`. Replace the local-only `ALLOWED_ORIGINS` value with the exact deployed FUTRON origin(s). Do not use a wildcard for credentialed application requests.

The Worker currently has no secrets and no privileged database access.
