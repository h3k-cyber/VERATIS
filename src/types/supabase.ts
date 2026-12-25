export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          account_status: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          account_status?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          email?: string | null;
          account_status?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      organizations: {
        Row: {
          id: string;
          name: string;
          organization_type: string | null;
          website_url: string | null;
          status: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          name: string;
          organization_type?: string | null;
          website_url?: string | null;
          status?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          name?: string;
          organization_type?: string | null;
          website_url?: string | null;
          status?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      organization_members: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string;
          role: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          organization_id: string;
          user_id: string;
          role?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          organization_id?: string;
          user_id?: string;
          role?: string | null;
          created_at?: string | null;
        };
      };
      access_requests: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          company_name: string | null;
          website_url: string | null;
          business_type: string | null;
          message: string | null;
          status: string | null;
          reviewed_at: string | null;
          created_at: string | null;
        };
        Insert: {
          full_name: string;
          email: string;
          company_name?: string | null;
          website_url?: string | null;
          business_type?: string | null;
          message?: string | null;
          status?: string | null;
          reviewed_at?: string | null;
          created_at?: string | null;
        };
        Update: {
          full_name?: string;
          email?: string;
          company_name?: string | null;
          website_url?: string | null;
          business_type?: string | null;
          message?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          reviewed_at?: string | null;
          created_at?: string | null;
        };
      };
      assets: {
        Row: {
          id: string;
          organization_id: string;
          domain: string;
          asset_type: string | null;
          verification_status: string | null;
          assessment_scope: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
      };
      assessment_runs: {
        Row: {
          id: string;
          organization_id: string;
          asset_id: string;
          status: string | null;
          assessment_date: string | null;
          completed_at: string | null;
          methodology_version: string;
          approved_by: string | null;
          coverage_percentage: number | null;
          created_at: string | null;
        };
      };
      findings: {
        Row: {
          id: string;
          organization_id: string;
          assessment_id: string;
          title: string;
          description: string | null;
          severity: string | null;
          confidence: string | null;
          status: string | null;
          remediation: string | null;
          discovered_at: string | null;
          resolved_at: string | null;
        };
      };
      security_scores: {
        Row: {
          id: string;
          organization_id: string;
          assessment_id: string;
          overall_score: number;
          grade: string;
          coverage_percentage: number | null;
          calculated_at: string | null;
        };
      };
      certifications: {
        Row: {
          id: string;
          organization_id: string;
          asset_id: string;
          assessment_id: string;
          verification_code: string;
          status: string | null;
          issued_at: string | null;
          expires_at: string | null;
          revoked_at: string | null;
          revocation_reason: string | null;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          notification_type: string | null;
          read_at: string | null;
          created_at: string | null;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          actor_id: string | null;
          organization_id: string | null;
          action: string;
          resource_type: string | null;
          resource_id: string | null;
          created_at: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      account_status: 'active' | 'suspended';
      organization_status: 'active' | 'suspended';
      access_request_status: 'pending' | 'approved' | 'rejected';
      member_role: 'owner' | 'member' | 'read_only';
      asset_verification_status: 'active' | 'inactive';
      asset_type: 'web_app' | 'api' | 'infrastructure';
      assessment_status: 'pending' | 'completed' | 'failed' | 'approved';
      finding_status: 'open' | 'resolved' | 'won_tfix';
      finding_severity: 'info' | 'low' | 'medium' | 'high' | 'critical';
      certification_status: 'pending' | 'active' | 'suspended' | 'expired' | 'revoked';
    };
  };
};