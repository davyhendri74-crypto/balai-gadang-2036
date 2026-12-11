# v9 — Quality engineering and release governance

## Added controls
- GitHub Actions runs a static quality gate for pull requests and feature/main pushes.
- Checks required HTML structure, charset, viewport, remote script dependencies, likely privileged secrets, and image alt attributes.
- The Command Center must disclose prototype/live-data status.
- Workflow uses read-only repository permissions and cancels superseded runs.

## What the gate does not prove
A passing static check does not prove accessibility conformance, security, data correctness, Supabase connectivity, migration success, browser compatibility, load capacity, or production readiness. Those require separate tests and evidence.

## Release sequence
1. Review CI result and resolve all failures.
2. Perform keyboard-only and screen-reader review.
3. Test mobile and desktop browser compatibility.
4. Verify project/repository pairing in Supabase.
5. Deploy reviewed migrations in a non-production environment.
6. Verify migration history, schema, grants and RLS using intended user roles.
7. Run frontend smoke tests against a read-only test dataset.
8. Approve production deployment only after evidence is recorded.

No database migrations or production configuration are changed by this release.
