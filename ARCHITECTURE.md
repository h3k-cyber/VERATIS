# ARCHITECTURE.md

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (BROWSER)                          │
├─────────────────────────────────────────────────────────────────┤
│  Next.js 16 (App Router) | TypeScript | Tailwind CSS           │
│  ├─ Public Pages: Homepage, Login, Request Access              │
│  ├─ Customer Dashboard: Security Overview                        │
│  ├─ Admin Dashboard: Management Console                          │
│  └─ API Routes: /api/auth/callback, /api/assessments           │
├─────────────────────────────────────────────────────────────────┤
│              SUPABASE (veratis-production)                        │
│  ├─ PostgreSQL Database (RLS enabled)                            │
│  │  ├─ profiles, organizations, organization_members            │
│  │  ├─ access_requests                                            │
│  │  ├─ assets, assessment_runs, findings                       │
│  │  ├─ security_scores, certifications                         │
│  │  └─ notifications, audit_logs                                │
│  ├─ Auth (Email/Provider)                                        │
│  ├─ Realtime                                                       │
│  └─ Storage (future: badge images, evidence)                     │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Authentication Flow
1. User visits `/request-access`
2. Form submission → `access_requests` table
3. Admin approves → Email with signup link
4. User sets password via Supabase Auth
5. Session created → Protected `/dashboard` routes

### Security Assessment Flow
1. Scheduled trigger → Creates `assessment_runs` record
2. METIS integration → Imports results via secure API
3. Results stored in `findings`, `security_scores`
4. Verification eligibility calculated
5. Badge issued → `certifications` table

## Key Design Decisions

### Tenant Isolation
- **Method**: Row Level Security (RLS) on all customer data
- **Policy**: `organization_members` acts as the access control matrix
- **Example**: User can only see assets from their organizations

### Invitation-Only Access
- No public registration
- Access requests reviewed by administrators
- Email invitations sent upon approval

### Deterministic Scoring
- No AI-based scoring
- Rule-based calculations
- Configurable weights by category
- Transparent to customers

## Security Features

| Feature | Implementation |
|---------|---------------|
| Password storage | Supabase Auth (bcrypt) |
| Session management | Supabase Auth JWT |
| Authorization | Server-side RLS + API checks |
| Audit logging | `audit_logs` table + middleware |
| Rate limiting | Supabase Edge functions (future) |

## Integration Points

### METIS (Future)
- Private authenticated API endpoint
- Schema validation via Zod
- Idempotency keys for imports
- Audit trail for all imports

### Telegram (Future)
- Bot-based account linking
- One-time tokens for security
- Notifications and assistance