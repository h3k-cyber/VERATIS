import { getAnalyticsSummary, getAccessRequestsSummary } from '@/lib/admin-data';
import { createClient } from '@/lib/supabase-server';
import { AdminAnalyticsDashboard } from '@/components/AdminAnalyticsDashboard';
import { Suspense } from 'react';

export default async function AnalyticsPage({
  searchParams,
}: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  const tab = (params.tab as string) || 'overview';
  const days = params.days ? parseInt(params.days as string) : 30;

  // Get user email for admin data queries (layout already verified auth/admin)
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Layout already redirects if no user or not admin, but handle gracefully
  const userEmail = user?.email;
  if (!userEmail) {
    return (
      <div className="space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">VERATIS Analytics</h1>
          </div>
        </header>
        <div className="bg-[#111827] border border-yellow-500/20 rounded-lg p-6 text-center">
          <p className="text-[#94A3B8]">Session not ready. Please refresh.</p>
        </div>
      </div>
    );
  }

  // Pre-fetch data for server-side rendering
  let analyticsData: any[] = [];
  let requestsData: any[] = [];
  let fetchError: string | null = null;

  try {
    [analyticsData, requestsData] = await Promise.all([
      getAnalyticsSummary(days, userEmail),
      getAccessRequestsSummary(days, userEmail),
    ]);
  } catch (err) {
    console.error('[ANALYTICS_PAGE] Fetch error:', err);
    fetchError = err instanceof Error ? err.message : 'Failed to load analytics data';
  }

  return (
    <div className="space-y-8">
      <AdminAnalyticsDashboard initialTab={tab} initialDays={days} userEmail={userEmail} />

      {/* Pre-fetched data for initial render - passed via a script tag or similar */}
      <script
        id="prefetched-data"
        type="application/json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            analyticsData,
            requestsData,
            fetchError,
          })
        }}
      />
    </div>
  );
}