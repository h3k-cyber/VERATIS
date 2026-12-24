# TESTING.md

## Test Coverage Plan

### Unit Tests
- Security scoring engine (boundary conditions)
- RLS policy verification
- Form validation utilities

### Integration Tests
- Authentication flows
- Organization tenant isolation
- Assessment import endpoint

### Running Tests

```bash
npm test           # Run all tests
npm test:unit      # Run unit tests only
npm test:integration  # Run integration tests
```

## Test Data

### Synthetic User Accounts
Use test credentials:
- Email: test@example.com
- Password: TestPass123!

### Mock Assessment Fixtures
```json
{
  "organization_id": "mock-org-1",
  "asset_id": "mock-asset-1",
  "findings": [
    {"severity": "high", "status": "open"},
    {"severity": "medium", "status": "resolved"}
  ],
  "score": 85,
  "grade": "B"
}
```

## Manual Testing Checklist

- [ ] Access request submission
- [ ] Login/logout flow
- [ ] Dashboard navigation
- [ ] RLS isolation test (cross-org access denied)
- [ ] Security score calculation
- [ ] Verification status display