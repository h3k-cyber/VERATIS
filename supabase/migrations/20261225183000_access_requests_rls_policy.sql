-- RLS Policy for access_requests table
-- Allows unauthenticated users to submit access requests (INSERT)
-- But prevents them from reading, updating, or deleting any records

-- Ensure RLS is enabled
alter table access_requests enable row level security;

-- Policy: Allow anyone to create a new access request
-- This allows the public (unauthenticated) to submit requests
create policy "Allow public to create access requests"
  on access_requests
  for insert
  to public
  using (true)
  with check (true);

-- Policy: Deny public access to select, update, delete on access_requests
-- This ensures unauthenticated users cannot read existing requests
-- or modify/delete any records
create policy "Deny public read access to access requests"
  on access_requests
  for select
  to public
  using (false);

create policy "Deny public update access to access requests"
  on access_requests
  for update
  to public
  using (false);

create policy "Deny public delete access to access requests"
  on access_requests
  for delete
  to public
  using (false);

-- For authenticated users (service_role only):
-- Allow full access for reviewing/approving requests
create policy "Service role can manage access requests"
  on access_requests
  for all
  to service_role
  using (true)
  with check (true);