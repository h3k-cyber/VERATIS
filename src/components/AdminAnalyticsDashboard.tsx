'use client';

import { useState, useEffect } from 'react';
import { AccessRequestModal } from '@/components/AccessRequestModal';
import { DashboardContent } from './DashboardContent';
import { DashboardSkeleton } from './DashboardSkeleton';

interface PrefetchedData {
  analyticsData: any[];
  requestsData: any[];
  fetchError: string | null;
}

interface AdminAnalyticsDashboardProps {
  initialTab: string;
  initialDays: number;
  userEmail: string;
}

export function AdminAnalyticsDashboard({ initialTab, initialDays, userEmail }: AdminAnalyticsDashboardProps) {
  const [tab, setTab] = useState(initialTab);
  const [days, setDays] = useState(initialDays);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [prefetchedData, setPrefetchedData] = useState<PrefetchedData | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    // Read pre-fetched data from script tag
    const scriptTag = document.getElementById('prefetched-data');
    if (scriptTag) {
      try {
        const data = JSON.parse(scriptTag.textContent || '{}');
        setPrefetchedData(data);
      } catch (e) {
        console.error('Failed to parse prefetched data:', e);
      }
    }
  }, []);

  const handleAction = async (action: 'accept' | 'accept_with_password' | 'decline' | 'resend_invitation', adminPassword?: string) => {
    if (!selectedRequest) return;

    try {
      const response = await fetch(`/api/admin/access-requests/${selectedRequest.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, adminPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Action failed');
      }

      // Refresh the page to show updated status
      window.location.reload();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Action failed');
      setTimeout(() => setActionError(null), 5000);
    }
  };

  const openModal = (request: any) => {
    setSelectedRequest(request);
    setActionError(null);
  };

  // Use prefetched data if available, otherwise show skeleton
  const analyticsData = prefetchedData?.analyticsData ?? [];
  const requestsData = prefetchedData?.requestsData ?? [];
  const fetchError = prefetchedData?.fetchError ?? null;

  if (!isHydrated) {
    return <DashboardSkeleton />;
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
            <button
              key={d}
              onClick={() => {
                setDays(d);
                const url = new URL(window.location.href);
                url.searchParams.set('days', String(d));
                url.searchParams.set('tab', tab);
                window.history.pushState({}, '', url);
              }}
              className={`px-3 py-1 text-xs rounded transition-colors ${days === d ? 'bg-[#3457D5] text-white' : 'text-[#94A3B8] hover:text-white'}`}
            >
              Last {d} Days
            </button>
          ))}
        </div>
      </header>

      {actionError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
          {actionError}
        </div>
      )}

      {fetchError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
          Failed to Load Analytics: {fetchError}
        </div>
      )}

      {prefetchedData && (
        <DashboardContent
          tab={tab}
          days={days}
          userEmail={userEmail}
          onOpenRequest={openModal}
          analyticsData={analyticsData}
          requestsData={requestsData}
        />
      )}

      {!prefetchedData && <DashboardSkeleton />}

      <AccessRequestModal
        request={selectedRequest}
        isOpen={!!selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onAction={handleAction}
      />
    </div>
  );
}