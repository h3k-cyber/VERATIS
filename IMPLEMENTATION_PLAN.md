# IMPLEMENTATION_PLAN.md

## 1. PROJECT OBJECTIVE
VERATIS is a professional security verification and continuous security monitoring platform for small businesses.

## 2. TECHNOLOGY STACK
- Framework: Next.js (App Router, TypeScript)
- UI: Tailwind CSS, shadcn/ui
- Database: Supabase PostgreSQL (RLS enabled)
- Authentication: Supabase Auth
- Visualization: Recharts
- Validation: Zod

## 3. ARCHITECTURE DESIGN
- **Tenant Isolation**: Row Level Security (RLS) policies based on `organization_id`.
- **API Strategy**: Server-side logic for sensitive operations; internal interface for future METIS integration.
- **Frontend**: Responsive, minimalist, premium cybersecurity visual identity.

## 4. PHASED IMPLEMENTATION ORDER
- **Phase 1**: Architecture and Database Schema (Current)
- **Phase 2**: Authentication and Organization Management
- **Phase 3**: Public Website & SEO
- **Phase 4**: Customer and Administrative Dashboards
- **Phase 5**: Security Scoring Engine & Verification System
- **Phase 6**: METIS Integration Interface & Telegram Prep
- **Phase 7**: Testing, Documentation, and Deployment Readiness

## 5. DATABASE SCHEMA SUMMARY
The system will manage:
- Organizations & Members
- Access Requests (Onboarding)
- Assets & Security Assessments
- Findings & Remediation
- Security Scores & Certifications

## 6. SECURITY REQUIREMENTS
- Strict RLS enforced on all customer data.
- Invitation-only registration flow.
- Audit logging for all actions.
