import Link from 'next/link';

export const metadata = {
  title: 'Verification Policy | VERATIS',
  description: 'Policy governing VERATIS security verification badges and criteria.',
};

export default function VerificationPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0e1a] text-white">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/10">
        <Link href="/" className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase text-emerald-400">Veratis</Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/technology">Technology</Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/methodology">Methodology</Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/pricing">Pricing</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Verification Policy</h1>
            <p className="text-gray-400 text-sm mt-2">Last updated: December 2026. <strong>This is a draft document requiring legal review.</strong></p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-white">1. Badge Eligibility</h2>
            <p className="text-gray-300 text-sm">
              VERATIS verification badges are awarded solely based on objective security posture assessments conducted through our methodology. Subscription payment provides access to assessments and monitoring but <strong>does not guarantee verification</strong>. A verified status requires meeting defined criteria across all six security categories without critical open vulnerabilities.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-white">2. Validity and Expiration</h2>
            <p className="text-gray-300 text-sm">
              Badges are tied to active assessments and regular continuous monitoring. If a customer fails to maintain security standards, or if their subscription lapses, verification status is automatically revoked or suspended.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-white">3. Scope Limitation</h2>
            <p className="text-gray-300 text-sm">
              Verification certifies the security posture of the specifically designated asset at the time of assessment. It does not certify unmonitored subdomains, third-party services, offline infrastructure, or future deployments.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-white/10 px-4 md:px-6 flex flex-col sm:flex-row items-center bg-[#0a0e1a]">
        <p className="text-xs text-gray-500">© 2026 VERATIS. All rights reserved.</p>
      </footer>
    </div>
  );
}