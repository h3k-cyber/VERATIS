import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0e1a] text-white">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/10">
        <Link className="flex items-center justify-center" href="/">
          <span className="font-bold text-xl tracking-tighter uppercase">Veratis</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/methodology">
            Methodology
          </Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/login">
            Login
          </Link>
          <Link
            className="text-sm font-medium bg-emerald-500 text-[#0a0e1a] px-4 py-1 rounded hover:bg-emerald-400 transition-colors"
            href="/request-access"
          >
            Request Access
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex flex-col items-center justify-center text-center px-4">
          <div className="space-y-4 max-w-[800px]">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Digital security <span className="text-emerald-500">for everyone.</span>
            </h1>
            <p className="mx-auto max-w-[600px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Continuous security monitoring, transparent scoring, and verifiable badges for small businesses and SaaS companies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                className="inline-flex h-12 items-center justify-center rounded-md bg-emerald-500 px-8 text-sm font-medium text-[#0a0e1a] shadow transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500"
                href="/request-access"
              >
                Request Access
              </Link>
              <Link
                className="inline-flex h-12 items-center justify-center rounded-md border border-white/20 px-8 text-sm font-medium shadow-sm transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-300"
                href="/methodology"
              >
                Explore Our Methodology
              </Link>
            </div>
          </div>
        </section>

        {/* Features Preview */}
        <section className="w-full py-12 md:py-24 border-t border-white/10 bg-white/[0.02]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="p-6 border border-white/10 rounded-lg space-y-2">
                <h3 className="text-xl font-bold text-emerald-400">Continuous Monitoring</h3>
                <p className="text-gray-400 text-sm">Automated weekly assessments to ensure your posture remains strong against emerging threats.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-lg space-y-2">
                <h3 className="text-xl font-bold text-emerald-400">Transparent Scores</h3>
                <p className="text-gray-400 text-sm">Understand exactly where you stand with a deterministic scoring engine and clear grades.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-lg space-y-2">
                <h3 className="text-xl font-bold text-emerald-400">Public Verification</h3>
                <p className="text-gray-400 text-sm">Build trust with customers using a verifiable security badge and public verification profile.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/10 px-4 md:px-6 flex flex-col sm:flex-row items-center">
        <p className="text-xs text-gray-500">© 2026 VERATIS. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link className="text-xs hover:underline underline-offset-4 text-gray-500" href="/terms">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4 text-gray-500" href="/privacy">
            Privacy Policy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
