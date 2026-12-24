# DATABASE_SCHEMA.md

## Overview
The VERATIS database, hosted on Supabase (PostgreSQL), uses UUIDs for primary keys, strict foreign key relationships, and RLS for tenant isolation.

## Core Tables

### 1. profiles
- `id` (UUID, primary key, references auth.users)
- `full_name` (Text)
- `email` (Text, unique)
- `account_status` (Enum: active, suspended)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### 2. organizations
- `id` (UUID, primary key)
- `name` (Text)
- `organization_type` (Text)
- `website_url` (Text)
- `status` (Enum: active, suspended)

### 3. organization_members
- `id` (UUID, primary key)
- `organization_id` (UUID, references organizations)
- `user_id` (UUID, references profiles)
- `role` (Enum: owner, member, read_only)

### 4. assets
- `id` (UUID, primary key)
- `organization_id` (UUID, references organizations)
- `domain` (Text)
- `verification_status` (Enum: active, inactive)

### 5. assessment_runs
- `id` (UUID, primary key)
- `organization_id` (UUID, references organizations)
- `asset_id` (UUID, references assets)
- `status` (Enum: pending, completed)

### 6. findings
- `id` (UUID, primary key)
- `organization_id` (UUID, references organizations)
- `assessment_id` (UUID, references assessment_runs)
- `severity` (Enum: info, low, medium, high, critical)
- `status` (Enum: open, resolved)

## Security
- All tables containing customer data MUST have RLS policies.
- Example: `CREATE POLICY "organization_isolation_policy" ON assets FOR ALL USING (auth.uid() IN (SELECT user_id FROM organization_members WHERE organization_id = assets.organization_id));`
