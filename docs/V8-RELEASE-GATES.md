# v8 — Command Center Intelligence

## Scope
A new standalone intelligence-center page for the Balai Gadang 2036 programme. It is additive and does not replace the existing root `index.html`.

## Included views
- Overview and release readiness
- Digital Twin scenario laboratory (illustrative compound index only)
- Data Observatory and data quality dimensions
- Disaster resilience readiness
- Governance and deployment evidence checklist

## Data integrity
No local official observations or live feeds are embedded. A status of pending is not a zero measurement. Scenario baseline 100 is a mathematical reference only. The spatial panel intentionally does not draw invented boundaries or risk layers.

## Integration status
This page is static and client-side only. It makes no network requests and does not connect to Supabase. Do not add a service-role or secret key to browser code. Supabase project identity, repository pairing, migration execution, RLS policies and frontend connectivity must be verified before production.

## Acceptance gates
1. Confirm the intended Supabase project ref and full GitHub repository selection.
2. Deploy reviewed migrations through the configured workflow.
3. Verify migration history and schema.
4. Audit RLS, grants and role mapping.
5. Add official data sources with metadata and validation.
6. Calibrate models using historical data and retain uncertainty.
7. Run accessibility, mobile, security and load tests before production.
