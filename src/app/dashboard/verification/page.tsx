export default async function VerificationPage() {
  const verificationCode = "VERATIS-SEC-8921";
  const publicUrl = `https://veratis.security/verify/${verificationCode}`;

  return (
    <>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Public Verification Badge</h1>
          <p className="text-gray-400 text-sm">Display your verified security status to customers and partners.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-6">
          <h3 className="font-bold text-lg text-emerald-400">Badge Status: Active</h3>
          <div className="bg-[#0a0e1a] border border-emerald-500/30 p-4 rounded flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">VERATIS Security Verified</p>
              <p className="text-xs text-gray-400 mt-1">Grade: A | Score: 92/100</p>
            </div>
            <span className="bg-emerald-500 text-[#0a0e1a] text-xs font-bold px-2.5 py-1 rounded">VERIFIED</span>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Public Verification URL</label>
            <input
              readOnly
              value={publicUrl}
              className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-sm text-gray-300 select-all"
            />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4">
          <h3 className="font-bold text-lg">Embed Snippet</h3>
          <p className="text-gray-400 text-sm">Copy and paste this HTML snippet into your website footer to display your verified security badge.</p>
          <textarea
            readOnly
            rows={4}
            value={`<a href="${publicUrl}" target="_blank"><img src="${publicUrl}/badge.svg" alt="VERATIS Security Verified" /></a>`}
            className="w-full bg-[#0a0e1a] border border-white/20 rounded p-3 text-xs text-emerald-400 font-mono select-all"
          ></textarea>
        </div>
      </div>
    </>
  );
}
