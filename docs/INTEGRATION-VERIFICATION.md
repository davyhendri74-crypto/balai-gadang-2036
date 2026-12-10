# Balai Gadang 2036 — Integration truth & release gates

## Confirmed from supplied screenshots
- Supabase dashboard project selector shows `karhutla-guardian`.
- GitHub integration settings are visible.
- Repository dropdown begins with `davyhendri74-crypto/balai-gadang-...`; full repository name is truncated.
- Working directory is `.`; production deploy toggle is enabled; production branch is `main`.
- GitHub repository `davyhendri74-crypto/balai-gadang-2036` exists, default branch `main`, with root `index.html`.

## Not yet verified
- The complete repository name selected in Supabase.
- Whether database migrations have run successfully.
- Whether the Supabase project shown is intended to be the Balai Gadang 2036 database.
- Whether the public website has a frontend Supabase URL and publishable key configured.

## Release gates
1. Confirm Supabase project name and project ref.
2. Confirm full repository name and production branch.
3. Review migration files under `supabase/migrations/`.
4. Verify migration history in Supabase after deployment.
5. Verify tables, grants, RLS, and role-specific policies.
6. Test frontend access using a publishable key only.
7. Verify provenance, reference year, validation status, and distinctions among actual, estimate, simulation, and projection.

No database schema changes are included in this feature branch.