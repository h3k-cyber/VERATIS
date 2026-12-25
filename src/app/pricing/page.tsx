import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0e1a] text-white">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/10">
        <Link className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase" href="/">
          Veratis
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-emerald-400" href="/technology">Technology</Link>
          <Link className="text-sm font-medium hover:text-emerald-400" href="/methodology">Methodology</Link>
          <Link className="text-sm font-medium hover:text-emerald-400" href="/pricing">Pricing</Link>
          <Link className="text-sm font-medium hover:text-emerald-400" href="/login">Login</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-16 max-w-5xl flex flex-col items-center">
        <h1 className="text-4xl font-bold tracking-tighter text-center mb-4">Simple, Transparent Pricing</h1>
        <p className="text-gray-400 text-center max-w-xl mb-12">
          Professional security verification and continuous monitoring for growing businesses.
        </p>

        <div className="bg-white/5 border border-emerald-500/30 p-8 rounded-xl max-w-md w-full relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 bg-emerald-500 text-[#0a0e1a] text-xs font-bold px-3 py-1 rounded-bl">
            POPULAR
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Standard Plan</h3>
            <p className="text-gray-400 text-sm mt-1">For small e-commerce and SaaS companies.</p>
          </div>
          <div className="flex items-baseline">
            <span className="text-4xl font-bold text-emerald-400">₹1,000</span>
            <span className="text-gray-400 ml-2">/ month</span>
          </div>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center">✓ Weekly security assessments</li>
            <li className="flex items-center">✓ Transparent scoring & grade</li>
            <li className="flex items-center">Eligibility for a publicly verifiable VERATIS security badge.</li>
            <p className="text-xs text-gray-500">Verification badges are awarded only when the assessed website meets VERATIS's defined security requirements. Subscription payment does not guarantee verification.</p>
            <li className="flex items-center">✓ Clear remediation guidance</li>
            <li className="flex items-center">✓ Dedicated support</li>
          </ul>
          <Link
            href="/request-access"
            className="block text-center bg-emerald-500 text-[#0a0e1a] font-bold py-3 rounded hover:bg-emerald-400 transition-colors"
          >
            Request Access
          </Link>
        </div>
      </main>
    </div>
  );
}
