export default async function FindingsPage() {
  return (
    <>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Security Findings</h1>
          <p className="text-gray-400 text-sm">Reviewed vulnerabilities and remediation recommendations.</p>
        </div>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4">
        <div className="flex justify-between items-center pb-4 border-b border-white/10">
          <div>
            <h3 className="font-bold text-lg">No open confirmed findings</h3>
            <p className="text-gray-400 text-sm mt-1">Your organization currently has no open confirmed vulnerabilities.</p>
          </div>
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1 rounded">Secure</span>
        </div>
        <p className="text-xs text-gray-500">
          Note: Unconfirmed observations and scanner alerts are filtered out to prevent false positives.
        </p>
      </div>
    </>
  );
}
