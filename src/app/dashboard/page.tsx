export default async function DashboardPage() {
  return (
    <>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Security Overview</h1>
          <p className="text-gray-400 text-sm">Monitor your continuous security posture and verification status.</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded text-emerald-400 text-sm font-medium">
          Active Monitoring
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
          <h3 className="text-gray-400 text-sm font-medium">Security Score</h3>
          <p className="text-3xl font-bold mt-2 text-emerald-400">92 / 100</p>
          <span className="text-xs text-emerald-500 mt-1 block">Grade: A (Eligible for Badge)</span>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
          <h3 className="text-gray-400 text-sm font-medium">Open Findings</h3>
          <p className="text-3xl font-bold mt-2">0</p>
          <span className="text-xs text-gray-400 mt-1 block">No critical vulnerabilities</span>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
          <h3 className="text-gray-400 text-sm font-medium">Next Assessment</h3>
          <p className="text-3xl font-bold mt-2">In 3 Days</p>
          <span className="text-xs text-gray-400 mt-1 block">Automated weekly scan</span>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Recent Assessment History</h3>
        <p className="text-sm text-gray-400">No recent assessment runs found. Connect an asset or wait for the initial scheduled scan.</p>
      </div>
    </>
  );
}
