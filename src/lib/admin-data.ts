import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isAdministrator } from './admin-config';

export async function getAdminSupabase() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet) {},
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !isAdministrator(user.email)) {
    throw new Error('Unauthorized');
  }

  return supabase;
}

export async function getAnalyticsSummary(days: number = 30) {
  const supabase = await getAdminSupabase();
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

export async function getAccessRequestsSummary(days?: number) {
  const supabase = await getAdminSupabase();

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
