'use client';

export function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-[#111827] border border-white/5 p-6 rounded-lg">
            <div className="h-4 bg-white/10 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-white/10 rounded w-1/2"></div>
            <div className="h-3 bg-white/10 rounded w-1/3 mt-1"></div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#111827] border border-white/5 rounded-lg p-6 h-96"></div>
        <div className="bg-[#111827] border border-white/5 rounded-lg p-6 h-96"></div>
      </div>
      <div className="bg-[#111827] border border-white/5 rounded-lg p-6 h-64"></div>
    </div>
  );
}