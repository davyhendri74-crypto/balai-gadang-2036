# Supabase deployment folder

The Supabase dashboard screenshot supplied in this project shows GitHub integration enabled, working directory `.`, production branch `main`, and the selected project name `karhutla-guardian`. The repository dropdown is truncated; verify its full name before relying on this pairing.

GitHub integration deploys database migrations from the repository's `supabase/` directory. Integration being enabled does not itself prove that a migration has run. Use generated migration files, review them, and verify migration history and schema after deployment. Do not put database passwords, service-role keys, or secret keys in Git.