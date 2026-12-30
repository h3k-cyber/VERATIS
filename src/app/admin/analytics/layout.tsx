import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isAdministrator } from '@/lib/admin-config';

async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet) {
          try { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); } catch {}
        },
      },
    }
  );
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  console.log('[ADMIN_LAYOUT] Auth result:', {
    hasError: !!error,
    errorMessage: error?.message,
    hasUser: !!user,
    userEmail: user?.email,
    userId: user?.id,
  });

  if (error || !user) {
    console.log('[ADMIN_LAYOUT] Redirecting to /login - no valid session');
    redirect('/login');
  }

  const adminCheck = isAdministrator(user.email);
  console.log('[ADMIN_LAYOUT] Admin check result:', { email: user.email, adminCheck });

  if (!adminCheck) {
    console.log('[ADMIN_LAYOUT] Redirecting to /dashboard - not admin');
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F1F5F9] flex">
      <aside className="w-64 border-r border-white/5 flex flex-col p-6 bg-[#111827]">
        <Link href="/" className="text-xl font-bold uppercase tracking-tighter mb-8 text-[#3457D5]">Veratis Analytics</Link>
        <nav className="space-y-4 flex-1">
          <Link href="/admin/analytics" className="block text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] px-3 py-2 rounded transition-colors">Overview</Link>
          <Link href="/admin/analytics?tab=traffic" className="block text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] px-3 py-2 rounded transition-colors">Traffic</Link>
          <Link href="/admin/analytics?tab=requests" className="block text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] px-3 py-2 rounded transition-colors">Access Requests</Link>
        </nav>
        <div className="pt-6 border-t border-white/5">
          <p className="text-xs text-[#94A3B8] truncate mb-2">{user.email}</p>
          <Link href="/dashboard" className="text-xs text-[#3457D5] hover:underline block mb-2">Back to User Dashboard</Link>
          <form action="/auth/signout" method="post">
            <button className="text-xs text-red-400 hover:underline">Sign Out</button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
