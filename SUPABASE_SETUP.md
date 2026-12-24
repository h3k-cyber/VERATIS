# SUPABASE_SETUP.md

## Supabase Project Configuration

### Project Details
- **Project Name**: veratis-production
- **URL**: https://sxjyjhroavmjrwntdviw.supabase.co

### Environment Variables
Set the following variables in your `.env` file:
```
NEXT_PUBLIC_SUPABASE_URL=<YOUR_SUPABASE_URL>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<YOUR_SUPABASE_ANON_KEY>
SUPABASE_SECRET_KEY=<YOUR_SUPABASE_SERVICE_ROLE_KEY>
```

## Database Migration Instructions

1. **Install Supabase CLI** (if not installed):
   ```bash
   curl -L https://github.com/supabase/cli/releases/latest/download/supabase_linux_x86_64.tar.gz | tar xzf -
   ./supabase/config --project-ref sxjyjhroavmjrwntdviw
   ```

2. **Apply Migrations**:
   Run migrations located in `supabase/migrations/`:
   ```bash
   supabase db push
   ```

3. **Enable Row Level Security**:
   Each migration includes RLS policy definitions. Verify in Supabase dashboard:
   - Auth > Settings > Policies

4. **Configure Auth**:
   - Settings > Auth > URL Configuration
   - Site URL: http://localhost:3000
   - Redirect URL: http://localhost:3000/auth/callback

## Tables Created

| Table | Description |
|-------|-------------|
| profiles | User profiles linked to auth.users |
| organizations | Customer organizations |
| organization_members | Many-to-many with roles |
| access_requests | Onboarding request queue |
| assets | Customer domains/assets |
| assessment_runs | Scheduled security scan records |
| findings | Identified security issues |
| security_scores | Calculated scores |
| certifications | Verification badges |
| telegram_links | Telegram integration |
| notifications | User notifications |
| audit_logs | Activity audit trail |

## Next Steps

1. [ ] Configure Stripe for payments (currently placeholder)
2. [ ] Set up Telegram bot webhook
3. [ ] Deploy to Vercel
4. [ ] Add custom domain