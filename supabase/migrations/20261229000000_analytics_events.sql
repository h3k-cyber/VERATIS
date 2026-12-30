-- Create analytics_events table
create table if not exists analytics_events (
  id uuid default uuid_generate_v4() primary key,
  event_id uuid unique not null,
  visitor_id uuid,
  page_path text not null,
  device_type text not null check (device_type in ('desktop', 'mobile', 'tablet', 'unknown')),
  traffic_source text not null check (traffic_source in ('direct', 'search', 'social', 'referral', 'unknown')),
  referrer_domain text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table analytics_events enable row level security;

-- Indexing for performance
create index if not exists idx_analytics_events_visitor_id on analytics_events(visitor_id);
create index if not exists idx_analytics_events_created_at on analytics_events(created_at);
create index if not exists idx_analytics_events_page_path on analytics_events(page_path);

-- RLS Policies
create policy "Admin can read analytics"
  on analytics_events for select
  using (
    auth.jwt() ->> 'email' in (
      select email from profiles where account_status = 'active'
    )
  );

-- Explicit service role access (bypasses RLS)
create policy "Service role can manage analytics"
  on analytics_events for all
  to service_role
  using (true)
  with check (true);
