# FUTRON Foundation

## Current scope
The repository now contains the first account UI and a starter Cloudflare Worker health endpoint. The account UI supports email/password sign-in, registration, password reset requests, and OAuth redirect initiation for Google and Apple.

OAuth providers still require provider credentials and redirect URLs to be configured in Supabase. The UI must not be described as fully live until those settings are verified.

## Database design
The migrations define profiles, workspaces, workspace members, projects, file metadata, and audit logs. RLS is enabled on every public table. Workspace membership checks use boolean-only helper functions in a non-exposed schema. Audit log writes are reserved for trusted server-side code.

The migrations are committed as source files only. They have **not** been applied to the hosted database because the Supabase database connection returned an authentication failure during verification.

## Worker
The Worker currently exposes only `GET /health` and strict origin-based CORS. It does not yet proxy database requests or verify user JWTs. Those routes must be added only after selecting and testing the project's JWT signing-key strategy.

## Verification
- `npm test`: Worker unit tests.
- `npm run build`: TypeScript check and Vite production build.
- Hosted database verification: pending a working Supabase database connection.
- Cloudflare deployment: pending account/environment configuration.
