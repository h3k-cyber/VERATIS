-- Add service role UPDATE policy for access_requests
-- Allows admin dashboard to update request status

create policy "Service role can manage access requests"
  on access_requests for all
  to service_role
  using (true)
  with check (true);

-- Add index for faster status filtering
create index if not exists idx_access_requests_status on access_requests(status);
create index if not exists idx_access_requests_created_at on access_requests(created_at desc);