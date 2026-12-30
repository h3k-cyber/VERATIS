# VERATIS Analytics Setup Guide

## 1. Supabase Migration
Apply the migration found in `supabase/migrations/20261229000000_analytics_events.sql` to your production Supabase database.

## 2. Environment Variables
Add the following variables to your production environment (e.g., Vercel):

- `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role secret key (keep this private).
- `ADMIN_EMAILS`: A comma-separated list of email addresses authorized to access the analytics dashboard (e.g., `admin@veratis.tech,owner@veratis.tech`).

The following should already be present:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## 3. Analytics Dashboard
The dashboard is available at:
`https://your-domain.com/admin/analytics`

Access requires:
1. An active account in the `profiles` table.
2. The account email must be listed in the `ADMIN_EMAILS` environment variable.

## 4. Privacy and Consent
- Analytics are disabled by default.
- Users must explicitly "Accept" via the cookie banner to start tracking.
- We do not store IP addresses, PII, or full user-agent strings.
- Only marketing page traffic is tracked. Private/dashboard pages are excluded.

## 5. Data Retention
Detailed analytics events are retained as raw records. It is recommended to implement a cleanup job to delete records older than 90 days if storage becomes an issue.
