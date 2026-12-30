import { createClient } from '@supabase/supabase-js';
import { isAdministrator } from './admin-config';

// Service role client for admin queries (bypasses RLS)
function getServiceRoleClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase configuration');
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function getAnalyticsSummary(days: number = 30, userEmail: string) {
  if (!isAdministrator(userEmail)) {
    throw new Error('Unauthorized');
  }

  try {
    const supabase = getServiceRoleClient();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    const startDateStr = startDate.toISOString();

    const { data: events, error } = await supabase
      .from('analytics_events')
      .select('*')
      .gte('created_at', startDateStr)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[ADMIN_DATA] Analytics query error:', error.message);
      throw new Error(`Analytics query failed: ${error.message}`);
    }
    return events ?? [];
  } catch (err) {
    console.error('[ADMIN_DATA] getAnalyticsSummary error:', err);
    throw err;
  }
}

export async function getAccessRequestsSummary(days: number | undefined, userEmail: string) {
  if (!isAdministrator(userEmail)) {
    throw new Error('Unauthorized');
  }

  try {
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
    if (error) {
      console.error('[ADMIN_DATA] Access requests query error:', error.message);
      throw new Error(`Access requests query failed: ${error.message}`);
    }
    return data ?? [];
  } catch (err) {
    console.error('[ADMIN_DATA] getAccessRequestsSummary error:', err);
    throw err;
  }
}
