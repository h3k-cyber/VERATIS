-- Temporary Credentials Table for Secure Credential Delivery
-- Stores encrypted temporary passwords with single-use retrieval tokens

create table if not exists temporary_credentials (
  id uuid default uuid_generate_v4() primary key,
  email text not null,
  full_name text not null,
  temporary_password_encrypted text not null,
  token text unique not null,
  token_expires_at timestamp with time zone not null,
  consumed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table temporary_credentials enable row level security;

-- Indexes
create index if not exists idx_temporary_credentials_token on temporary_credentials(token);
create index if not exists idx_temporary_credentials_email on temporary_credentials(email);
create index if not exists idx_temporary_credentials_expires on temporary_credentials(token_expires_at);

-- RLS Policies
-- Service role can manage all (for admin operations)
create policy "Service role can manage temporary credentials"
  on temporary_credentials for all
  to service_role
  using (true)
  with check (true);

-- Public can only insert (not needed, admin creates) and select by token (for credential retrieval)
-- We'll handle retrieval via service role API, not direct table access
create policy "Public can verify token"
  on temporary_credentials for select
  to public
  using (token_expires_at > now() and consumed_at is null);

-- Prevent public from inserting/updating/deleting
create policy "Deny public insert"
  on temporary_credentials for insert
  to public
  with check (false);

create policy "Deny public update"
  on temporary_credentials for update
  to public
  using (false);

create policy "Deny public delete"
  on temporary_credentials for delete
  to public
  using (false);