import { Database } from '@/types/supabase';

export type Profile = Database['public']['Tables']['profiles']['Row'] | null;
export type Organization = Database['public']['Tables']['organizations']['Row'];
export type OrganizationMember = Database['public']['Tables']['organization_members']['Row'];
export type Asset = Database['public']['Tables']['assets']['Row'];
export type AssessmentRun = Database['public']['Tables']['assessment_runs']['Row'];
export type Finding = Database['public']['Tables']['findings']['Row'];
export type Certification = Database['public']['Tables']['certifications']['Row'];