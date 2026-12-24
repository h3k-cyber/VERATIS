import Link from 'next/link';

export default function MethodologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0e1a] text-white">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/10">
        <Link className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase" href="/">
          Veratis
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-emerald-400" href="/methodology">Methodology</Link>
          <Link className="text-sm font-medium hover:text-emerald-400" href="/pricing">Pricing</Link>
          <Link className="text-sm font-medium hover:text-emerald-400" href="/login">Login</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl space-y-8">
        <h1 className="text-4xl font-bold tracking-tighter text-emerald-400">Assessment Methodology</h1>
        <p className="text-gray-300 text-lg">
          VERATIS provides rigorous, continuous security verification tailored for growing businesses. Our deterministic scoring engine ensures consistent evaluation across six essential security categories.
        </p>

        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-white">1. Identity and Access Management (25%)</h3>
            <p className="text-gray-400 text-sm">Evaluating user privileges, multi-factor authentication enforcement, and access controls.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-white">2. Data Protection (20%)</h3>
            <p className="text-gray-400 text-sm">Ensuring robust encryption in transit and at rest, secure data handling, and privacy compliance.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-white">3. Application Security (20%)</h3>
            <p className="text-gray-400 text-sm">Defending against injection flaws, broken authorization, cross-site scripting, and business logic bypasses.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-white">4. Infrastructure Configuration (15%)</h3>
            <p className="text-gray-400 text-sm">Hardening cloud environments, network services, storage permissions, and server headers.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-white">5. Software Maintenance (10%)</h3>
            <p className="text-gray-400 text-sm">Tracking dependency vulnerabilities, timely patch management, and secure build pipelines.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-white">6. Monitoring and Remediation (10%)</h3>
            <p className="text-gray-400 text-sm">Analyzing log integrity, alerting responsiveness, and vulnerability remediation velocity.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
