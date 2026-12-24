# METIS_INTEGRATION.md

## Integration Planning

### Current Architecture
- VERATIS operates as a standalone application
- Database schema prepared for METIS data import
- No active scanning functionality in website

### Future Integration Interface

#### Endpoint Design
```
POST /api/internal/assessments/imports
Headers:
  X-Metis-Secret: <METIS_INTEGRATION_SECRET>
  Content-Type: application/json

Body:
{
  "assessment_id": "uuid",
  "organization_id": "uuid",
  "control_results": [...],
  "findings": [...],
  "coverage_percentage": 89.5
}
```

#### Security Measures
1. **Authentication**: Shared secret (METIS_INTEGRATION_SECRET)
2. **Replay Protection**: Idempotency key via `assessment_id`
3. **Validation**: Zod schema validates all incoming data
4. **Audit Trail**: All imports logged to `audit_logs`

#### Data Flow
```
METIS ──[assessment results]──> VERATIS
                              (validated & deduplicated)
                              ↓
                    assessment_runs (status: approved)
                    findings (inserted/updated)
                    security_scores (calculated)
                    certifications (eligibility check)
```

### Implementation Steps
1. Create `/app/api/internal/assessments/route.ts`
2. Add Zod validation schema
3. Implement idempotency check
4. Add audit log entry
5. Update assessment status
6. Send notification to organization