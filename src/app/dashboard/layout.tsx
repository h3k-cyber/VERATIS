import { createServerClient } from '@supabase/ssr';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { cookies } from 'next/headers';

async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component.
          }
        },
      },
    }
  );
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col p-6">
        <Link href="/" className="text-xl font-bold uppercase tracking-tighter mb-8 text-emerald-400">Veratis</Link>
        <nav className="space-y-4 flex-1">
          <Link href="/dashboard" className="block text-sm font-medium text-gray-400 hover:text-white px-3 py-2 rounded transition-colors">Overview</Link>
          <Link href="/dashboard/findings" className="block text-sm font-medium text-gray-400 hover:text-white px-3 py-2 rounded transition-colors">Findings</Link>
          <Link href="/dashboard/verification" className="block text-sm font-medium text-gray-400 hover:text-white px-3 py-2 rounded transition-colors">Verification Badge</Link>
          <Link href="/dashboard/settings" className="block text-sm font-medium text-gray-400 hover:text-white px-3 py-2 rounded transition-colors">Settings</Link>
        </nav>
        <div className="pt-6 border-t border-white/10">
          <p className="text-xs text-gray-400 truncate mb-2">{user.email}</p>
          <form action="/auth/signout" method="post">
            <button className="text-xs text-red-400 hover:underline">Sign Out</button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
