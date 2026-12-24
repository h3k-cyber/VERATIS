# SECURITY.md

## Security Architecture

### Authentication & Authorization
- **Authentication**: Supabase Auth with email/password (bcrypt hashing)
- **Authorization**: Row Level Security (RLS) on all customer data
- **Session**: JWT-based authentication via Supabase client

### Data Protection
- All secrets stored in `.env` (never committed)
- Production keys only accessible server-side
- Customer data isolated via organization_id

### RLS Policies (To be implemented in Supabase)

```sql
-- Profiles: Users can only see their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (id = auth.uid());

-- Organizations: Access via organization_members
CREATE POLICY "Users can view own organization"
  ON organizations FOR ALL
  USING (id IN (SELECT organization_id FROM organization_members WHERE user_id = auth.uid()));

-- Assets: Access via organization membership
CREATE POLICY "Users can view their organization's assets"
  ON assets FOR SELECT
  USING (organization_id IN (SELECT organization_id FROM organization_members WHERE user_id = auth.uid()));
```

### Security Checklist for Deployment

- [ ] Enable HTTPS on production
- [ ] Configure proper CORS origins in Supabase
- [ ] Set up rate limiting at API gateway
- [ ] Enable audit logging for sensitive operations
- [ ] Implement CSP headers
- [ ] Set up security.txt and /.well-known

### Known Limitations

1. **Payment Processing**: Not yet integrated - manual subscription management
2. **Rate Limiting**: Not implemented - relies on Supabase
3. **CORS**: Default Supabase settings in development

## Best Practices

1. Never commit `.env` files
2. Review RLS policies before deploying
3. Use service role key only on server-side
4. Implement proper backup procedures for Supabase