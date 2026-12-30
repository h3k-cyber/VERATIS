-- Fix column-level permissions for service_role on access_requests
-- The service_role needs UPDATE on all columns, not just status

-- Grant UPDATE on all columns of access_requests to service_role
GRANT UPDATE ON access_requests TO service_role;

-- Also ensure service_role has all necessary permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON access_requests TO service_role;

-- Verify the grants
-- \dp access_requests