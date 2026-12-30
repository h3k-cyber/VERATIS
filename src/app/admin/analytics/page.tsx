import { getAnalyticsSummary, getAccessRequestsSummary } from '@/lib/admin-data';
import { createClient } from '@/lib/supabase-server';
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

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">VERATIS Analytics</h1>
          <p className="text-[#94A3B8] text-sm mt-1">Private administrator metrics and traffic overview.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#111827] border border-white/5 rounded p-1">
          {[7, 30, 90].map((d) => (
            <a key={d} href={`/admin/analytics?days=${d}&tab=${tab}`} className={`px-3 py-1 text-xs rounded transition-colors ${days === d ? 'bg-[#3457D5] text-white' : 'text-[#94A3B8] hover:text-white'}`}>Last {d} Days</a>
          ))}
        </div>
      </header>

      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent tab={tab} days={days} userEmail={userEmail} />
      </Suspense>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-[#111827] border border-white/5 p-6 rounded-lg animate-pulse">
            <div className="h-4 bg-white/10 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-white/10 rounded w-1/2"></div>
            <div className="h-3 bg-white/10 rounded w-1/3 mt-1"></div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#111827] border border-white/5 rounded-lg p-6 animate-pulse h-96"></div>
        <div className="bg-[#111827] border border-white/5 rounded-lg p-6 animate-pulse h-96"></div>
      </div>
      <div className="bg-[#111827] border border-white/5 rounded-lg p-6 animate-pulse h-64"></div>
    </div>
  );
}

async function DashboardContent({ tab, days, userEmail }: { tab: string; days: number; userEmail: string }) {
  let analyticsData: any[] = [];
  let requestsData: any[] = [];
  let fetchError: string | null = null;

  try {
    [analyticsData, requestsData] = await Promise.all([
      getAnalyticsSummary(days, userEmail),
      getAccessRequestsSummary(days, userEmail),
    ]);
  } catch (err) {
    console.error('[DASHBOARD_CONTENT] Fetch error:', err);
    fetchError = err instanceof Error ? err.message : 'Failed to load analytics data';
  }

  if (fetchError) {
    return (
      <div className="bg-[#111827] border border-red-500/20 rounded-lg p-6">
        <h2 className="text-xl font-bold text-red-400 mb-4">Failed to Load Analytics</h2>
        <p className="text-[#94A3B8] mb-4">{fetchError}</p>
        <p className="text-xs text-[#94A3B8]">Check Vercel function logs for details. Ensure Supabase service role key is configured and analytics_events table exists.</p>
      </div>
    );
  }

  const totalViews = analyticsData?.length || 0;
  const uniqueVisitors = new Set(analyticsData?.map(e => e.visitor_id).filter(Boolean)).size;
  const totalRequests = requestsData?.length || 0;
  const avgViewsPerVisitor = uniqueVisitors > 0 ? (totalViews / uniqueVisitors).toFixed(1) : 0;

  if (tab === 'requests') return <AccessRequestsView requestsData={requestsData} totalRequests={totalRequests} days={days} userEmail={userEmail} />;

  const pageViews = analyticsData?.reduce((acc: any, event) => { acc[event.page_path] = (acc[event.page_path] || 0) + 1; return acc; }, {});
  const sortedPages = Object.entries(pageViews || {}).map(([path, count]) => ({ path, count })).sort((a: any, b: any) => b.count - a.count).slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Unique Visitors" value={uniqueVisitors} label="Estimates based on consent" />
        <MetricCard title="Total Page Views" value={totalViews} label="Raw event count" />
        <MetricCard title="Access Requests" value={totalRequests} label="Submissions received" />
        <MetricCard title="Views per Visitor" value={avgViewsPerVisitor} label="Average engagement" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#111827] border border-white/5 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Popular Pages</h2>
          <div className="space-y-4">
            {sortedPages.map((page: any) => {
              const percentage = totalViews > 0 ? Math.round((page.count / totalViews) * 100) : 0;
              return (
                <div key={page.path} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{page.path}</span>
                    <span className="text-[#94A3B8]">{page.count} views ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#3457D5] h-full rounded-full" style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              );
            })}
            {sortedPages.length === 0 && <p className="text-[#94A3B8] text-center py-12">No traffic data available yet.</p>}
          </div>
        </div>

        <div className="bg-[#111827] border border-white/5 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Devices</h2>
          <div className="space-y-6">
            {['desktop', 'mobile', 'tablet', 'unknown'].map(type => {
              const count = analyticsData?.filter(e => e.device_type === type).length || 0;
              const percentage = totalViews > 0 ? Math.round((count / totalViews) * 100) : 0;
              if (count === 0 && totalViews > 0) return null;
              return (
                <div key={type} className="flex items-center gap-4">
                  <div className="w-full space-y-1">
                    <div className="flex justify-between text-xs uppercase tracking-wider text-[#94A3B8]">
                      <span>{type}</span><span>{percentage}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-[#3457D5] h-full rounded-full" style={{ width: `${percentage}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            })}
            {totalViews === 0 && <p className="text-[#94A3B8] text-center py-12">No device data.</p>}
          </div>
        </div>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6">Traffic Sources</h2>
        <div className="space-y-4">
          {['direct', 'search', 'social', 'referral', 'unknown'].map(source => {
            const count = analyticsData?.filter(e => e.traffic_source === source).length || 0;
            const percentage = totalViews > 0 ? Math.round((count / totalViews) * 100) : 0;
            if (count === 0 && totalViews > 0) return null;
            return (
              <div key={source} className="flex justify-between text-sm">
                <span className="capitalize">{source}</span>
                <span className="text-[#94A3B8]">{count} ({percentage}%)</span>
              </div>
            );
          })}
          {totalViews === 0 && <p className="text-[#94A3B8] text-center py-8">No traffic source data.</p>}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, label }: { title: string; value: string | number; label: string }) {
  return (
    <div className="bg-[#111827] border border-white/5 p-6 rounded-lg">
      <h3 className="text-[#94A3B8] text-sm font-medium">{title}</h3>
      <p className="text-3xl font-bold mt-2 text-[#F1F5F9]">{value}</p>
      <span className="text-xs text-[#94A3B8] mt-1 block">{label}</span>
    </div>
  );
}

function AccessRequestsView({ requestsData, totalRequests, days, userEmail }: { requestsData: any[]; totalRequests: number; days: number; userEmail: string }) {
  return (
    <div className="bg-[#111827] border border-white/5 rounded-lg overflow-hidden">
      <div className="p-6 border-b border-white/5">
        <h2 className="text-xl font-bold">Access Requests</h2>
        <p className="text-[#94A3B8] text-sm mt-1">Showing {totalRequests} requests from the last {days} days.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 text-[#94A3B8] text-xs uppercase tracking-wider">
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium">Company</th>
              <th className="px-6 py-3 font-medium">Email</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {requestsData?.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-[#94A3B8]">No requests found in this period.</td></tr>
            ) : (
              requestsData?.map((req) => (
                <tr key={req.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium">{req.full_name}</td>
                  <td className="px-6 py-4 text-sm text-[#94A3B8]">{req.company_name || 'N/A'}</td>
                  <td className="px-6 py-4 text-sm text-[#94A3B8]">{req.email}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                      req.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                      req.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>{req.status}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#94A3B8]">{new Date(req.created_at).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
