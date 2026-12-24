-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text unique,
  account_status text default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Organizations table
create table organizations (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  organization_type text,
  website_url text,
  status text default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Organization Members table
create table organization_members (
  id uuid default uuid_generate_v4() primary key,
  organization_id uuid references organizations on delete cascade not null,
  user_id uuid references profiles on delete cascade not null,
  role text default 'member',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table profiles enable row level security;
alter table organizations enable row level security;
alter table organization_members enable row level security;

-- Access Requests table
create table access_requests (
  id uuid default uuid_generate_v4() primary key,
  full_name text not null,
  email text not null,
  company_name text,
  website_url text,
  business_type text,
  message text,
  status text default 'pending',
  reviewed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Assets table
create table assets (
  id uuid default uuid_generate_v4() primary key,
  organization_id uuid references organizations on delete cascade not null,
  domain text not null,
  asset_type text default 'web_app',
  verification_status text default 'inactive',
  assessment_scope text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Assessment Runs table
create table assessment_runs (
  id uuid default uuid_generate_v4() primary key,
  organization_id uuid references organizations on delete cascade not null,
  asset_id uuid references assets on delete cascade not null,
  status text default 'pending',
  assessment_date timestamp with time zone default timezone('utc'::text, now()) not null,
  completed_at timestamp with time zone,
  methodology_version text not null,
  approved_by uuid references profiles(id),
  coverage_percentage numeric(5,2) default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Findings table
create table findings (
  id uuid default uuid_generate_v4() primary key,
  organization_id uuid references organizations on delete cascade not null,
  assessment_id uuid references assessment_runs on delete cascade not null,
  title text not null,
  description text,
  severity text not null,
  confidence text,
  status text default 'open',
  remediation text,
  discovered_at timestamp with time zone default timezone('utc'::text, now()) not null,
  resolved_at timestamp with time zone
);

-- Security Scores table
create table security_scores (
  id uuid default uuid_generate_v4() primary key,
  organization_id uuid references organizations on delete cascade not null,
  assessment_id uuid references assessment_runs on delete cascade not null,
  overall_score integer not null,
  grade text not null,
  coverage_percentage numeric(5,2) default 0,
  calculated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Certifications table
create table certifications (
  id uuid default uuid_generate_v4() primary key,
  organization_id uuid references organizations on delete cascade not null,
  asset_id uuid references assets on delete cascade not null,
  assessment_id uuid references assessment_runs on delete cascade not null,
  verification_code text unique not null,
  status text default 'pending',
  issued_at timestamp with time zone,
  expires_at timestamp with time zone,
  revoked_at timestamp with time zone,
  revocation_reason text
);

-- Enable RLS for new tables
alter table access_requests enable row level security;
alter table assets enable row level security;
alter table assessment_runs enable row level security;
alter table findings enable row level security;
alter table security_scores enable row level security;
alter table certifications enable row level security;

-- Policies for organization isolation
create policy "Users can view their own organization"
  on organizations for select
  using (id in (select organization_id from organization_members where user_id = auth.uid()));

create policy "Users can view their organization's assets"
  on assets for select
  using (organization_id in (select organization_id from organization_members where user_id = auth.uid()));

create policy "Users can view their organization's findings"
  on findings for select
  using (organization_id in (select organization_id from organization_members where user_id = auth.uid()));
