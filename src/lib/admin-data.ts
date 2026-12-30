import { createClient } from '@supabase/supabase-js';
import { isAdministrator } from './admin-config';

// Service role client for admin queries (bypasses RLS)
function getServiceRoleClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

export async function getAnalyticsSummary(days: number = 30, userEmail: string) {
  if (!isAdministrator(userEmail)) {
    throw new Error('Unauthorized');
  }

  const supabase = getServiceRoleClient();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  const startDateStr = startDate.toISOString();

  const { data: events, error } = await supabase
    .from('analytics_events')
    .select('*')
    .gte('created_at', startDateStr)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return events;
}

export async function getAccessRequestsSummary(days: number | undefined, userEmail: string) {
  if (!isAdministrator(userEmail)) {
    throw new Error('Unauthorized');
  }

  const supabase = getServiceRoleClient();

  let query = supabase
    .from('access_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (days) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    query = query.gte('created_at', startDate.toISOString());
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}
