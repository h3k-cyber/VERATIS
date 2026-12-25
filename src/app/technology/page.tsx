import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Technology | The Intelligence Behind VERATIS",
  description: "Learn about the core intelligence architecture of VERATIS, powered by METIS multi-agent security engine and Cortex contextual memory.",
};

export default function TechnologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0e1a] text-white">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/10 bg-[#0a0e1a]/50 backdrop-blur supports-[backdrop-filter]:bg-[#0a0e1a]/60">
        <Link href="/" className="flex items-center justify-center">
          <span className="font-bold text-xl tracking-tighter uppercase text-emerald-400">Veratis</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/technology">
            Technology
          </Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/methodology">
            Methodology
          </Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium hover:text-emerald-400 transition-colors" href="/login">
            Login
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 border-b border-white/10">
          <div className="container px-4 md:px-6 max-w-5xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              The Intelligence Behind <span className="text-emerald-400">VERATIS</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Coordinated intelligence. Persistent knowledge. Transparent security.
            </p>
          </div>
        </section>

        {/* Ecosystem Overview */}
        <section className="w-full py-16 md:py-24 bg-white/5">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">A Unified Intelligence Ecosystem</h2>
                <p className="text-gray-400 text-lg">
                  VERATIS is built upon a sophisticated technological foundation designed to move beyond simple point-in-time scans. Our architecture creates a continuous cycle of assessment, learning, and verification.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">V</div>
                    <div>
                      <h4 className="font-bold text-white">VERATIS — The Platform</h4>
                      <p className="text-sm text-gray-500 text-balance">The intuitive interface where security outcomes are visualized, managed, and verified.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">M</div>
                    <div>
                      <h4 className="font-bold text-white">METIS — The Intelligence</h4>
                      <p className="text-sm text-gray-500 text-balance">Coordinating specialized security assessment and analysis workflows with consistent rigor.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">C</div>
                    <div>
                      <h4 className="font-bold text-white">CORTEX — The Memory</h4>
                      <p className="text-sm text-gray-500 text-balance">Preserving historical context and security insights to ensure every assessment builds on the last.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Architecture Visualization */}
              <div className="relative p-8 border border-white/10 rounded-2xl bg-[#0a0e1a] shadow-2xl overflow-hidden min-h-[400px] flex items-center justify-center">
                <svg width="400" height="340" viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="max-w-full">
                  {/* Nodes */}
                  <rect x="125" y="20" width="150" height="60" rx="8" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="2" />
                  <text x="200" y="50" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="bold" fontFamily="sans-serif">VERATIS</text>
                  <text x="200" y="68" textAnchor="middle" fill="#6b7280" fontSize="10" fontFamily="sans-serif">The Platform</text>

                  <rect x="125" y="140" width="150" height="60" rx="8" fill="#10b981" fillOpacity="0.05" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
                  <text x="200" y="170" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold" fontFamily="sans-serif">METIS</text>
                  <text x="200" y="188" textAnchor="middle" fill="#6b7280" fontSize="10" fontFamily="sans-serif">The Intelligence</text>

                  <rect x="125" y="260" width="150" height="60" rx="8" fill="#10b981" fillOpacity="0.05" stroke="#10b981" strokeWidth="2" />
                  <text x="200" y="290" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold" fontFamily="sans-serif">CORTEX</text>
                  <text x="200" y="308" textAnchor="middle" fill="#6b7280" fontSize="10" fontFamily="sans-serif">The Memory</text>

                  {/* Connections */}
                  <path d="M200 80V140" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.4" />
                  <path d="M200 200V260" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.4" />

                  {/* Animated indicators (simulated with CSS animations on the actual page) */}
                  <circle cx="200" cy="110" r="3" fill="#10b981">
                    <animate attributeName="cy" from="80" to="140" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="200" cy="230" r="3" fill="#10b981">
                    <animate attributeName="cy" from="200" to="260" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* METIS & CORTEX Detail */}
        <section className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto space-y-16">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="order-2 lg:order-1 space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider">Intelligence</div>
                <h3 className="text-3xl font-bold">METIS: Multi-Agent Assessment Engine</h3>
                <p className="text-gray-400">
                  METIS coordinates specialized intelligence workflows to support structured security assessments. It breaks down complex security evaluations into manageable tasks, ensuring every part of your infrastructure is reviewed with consistent rigor and evidence-based validation.
                </p>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Coordinated assessment workflows
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Structured evidence review and validation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Consistent, high-quality security reporting
                  </li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 bg-white/5 border border-white/10 p-10 rounded-2xl">
                 <div className="w-full aspect-video bg-[#0a0e1a] border border-white/10 rounded flex items-center justify-center overflow-hidden">
                    <div className="text-emerald-500 font-mono text-xs opacity-50 select-none">
                      assessment_engine.execute_workflow("metis-standard-v1")
                    </div>
                 </div>
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="bg-white/5 border border-white/10 p-10 rounded-2xl">
                 <div className="w-full aspect-video bg-[#0a0e1a] border border-white/10 rounded flex items-center justify-center overflow-hidden">
                    <div className="text-emerald-500 font-mono text-xs opacity-50 select-none">
                      knowledge_store.retrieve_context("org-482-historical")
                    </div>
                 </div>
              </div>
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider">Memory</div>
                <h3 className="text-3xl font-bold">Cortex: Persistent Knowledge Architecture</h3>
                <p className="text-gray-400">
                  Cortex is designed to preserve relevant security knowledge and historical assessment context. Instead of treating every scan as a disconnected event, Cortex retains verified observations and remediation insights, allowing future assessments to build upon existing knowledge and provide deeper security continuity.
                </p>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Persistent contextual security memory
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Retention of historical remediation insights
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Context-aware assessment acceleration
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="w-full py-16 md:py-24 border-t border-white/10">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-white">Why It Matters to Your Business</h2>
              <p className="text-gray-400">Built for security outcome, not just compliance check-marks.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Unmatched Continuity</h4>
                <p className="text-sm text-gray-500">Historical assessment context helps identify recurring security issues and improve continuity between assessments.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Deeper Posture Insights</h4>
                <p className="text-sm text-gray-500">Clearer understanding of historical security posture helps identify long-term trends and risks.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Actionable Remediation</h4>
                <p className="text-sm text-gray-500">Structured review of security observations leads to more actionable and effective remediation guidance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Responsible Security */}
        <section className="w-full py-16 md:py-24 bg-white/5">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-2xl font-bold text-white">Responsible Security Principles</h2>
            <p className="text-gray-400 italic">
              "We believe in transparent, evidence-based security. Our technology is designed to enhance human assessment capability, not replace the rigor of expert security verification."
            </p>
            <div className="pt-8">
              <Link
                className="inline-flex h-12 items-center justify-center rounded-md bg-emerald-500 px-8 text-sm font-bold text-[#0a0e1a] shadow transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                href="/request-access"
              >
                Request Access for Your Business
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/10 px-4 md:px-6 flex flex-col sm:flex-row items-center bg-[#0a0e1a]">
        <p className="text-xs text-gray-500">
          © 2026 VERATIS. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link className="text-xs hover:underline hover:text-emerald-400 text-gray-500 transition-colors" href="/technology">
            Technology
          </Link>
          <Link className="text-xs hover:underline hover:text-emerald-400 text-gray-500 transition-colors" href="/terms">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline hover:text-emerald-400 text-gray-500 transition-colors" href="/privacy">
            Privacy Policy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
