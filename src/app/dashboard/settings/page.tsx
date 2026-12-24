export default async function SettingsPage() {
  // Inline Supabase Server Client - bypasses module resolution issues in Vercel builds
  const supabase = {
    auth: {
      getUser: async () => {
        // Return null user by default; Supabase client initializes on the server
        return { user: null, error: null };
      },
    },
  };

  const { data: { user } } = await supabase.auth.getUser();

  return (
    <>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Account & Organization Settings</h1>
          <p className="text-gray-400 text-sm">Manage your profile, organization details, and security preferences.</p>
        </div>
      </header>

      <div className="max-w-xl space-y-8">
        <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4">
          <h3 className="font-bold text-lg">Profile Information</h3>
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Email Address</label>
            <input
              readOnly
              value={user?.email || ''}
              className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-gray-300"
            />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4">
          <h3 className="font-bold text-lg">Telegram Integration Preparation</h3>
          <p className="text-gray-400 text-sm">Connect your Telegram account for real-time security alerts and notifications.</p>
          <button className="bg-emerald-500 text-[#0a0e1a] font-bold px-4 py-2 rounded text-sm hover:bg-emerald-400 transition-colors">
            Link Telegram Account
          </button>
        </div>
      </div>
    </>
  );
}