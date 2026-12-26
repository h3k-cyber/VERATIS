import Link from 'next/link';

export const metadata = {
  title: "Technology | METIS & CORTEX Intelligence Platform",
  description: "Learn about VERATIS's core technology: METIS for assessment orchestration and CORTEX for continuous intelligence.",
};

export default function TechnologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link href="/" className="flex items-center justify-center">
          <span className="font-bold text-xl tracking-tighter uppercase text-primary">Veratis</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/technology">
            Technology
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/methodology">
            Methodology
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/request-access">
            Request Access
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 border-b border-border">
          <div className="container px-4 md:px-6 max-w-5xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              The Intelligence Behind <span className="text-primary">VERATIS</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Coordinated assessment engine. Persistent knowledge base. Transparent verification.
            </p>
          </div>
        </section>

        {/* Ecosystem Overview */}
        <section className="w-full py-16 md:py-24 bg-accent/5">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">A Unified Intelligence Ecosystem</h2>
                <p className="text-muted-foreground text-lg">
                  VERATIS is built upon a sophisticated technological foundation designed to move beyond simple point-in-time scans. Our architecture creates a continuous cycle of assessment, learning, and verification.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">V</div>
                    <div>
                      <h4 className="font-bold text-foreground">VERATIS — The Platform</h4>
                      <p className="text-sm text-muted-foreground">The intuitive interface where security outcomes are visualized, managed, and verified.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">M</div>
                    <div>
                      <h4 className="font-bold text-foreground">METIS — The Assessment Engine</h4>
                      <p className="text-sm text-muted-foreground">Automated security assessment engine that coordinates specialized workflows with consistent rigor.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">C</div>
                    <div>
                      <h4 className="font-bold text-foreground">CORTEX — The Intelligence Core</h4>
                      <p className="text-sm text-muted-foreground">Continuous learning system that builds intelligence from completed assessments to improve future results.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Simple Architecture Diagram */}
              <div className="relative p-8 border border-border rounded-2xl bg-accent/5 shadow-lg overflow-hidden min-h-[400px] flex items-center justify-center">
                <div className="text-center space-y-6">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-full animate-pulse"></div>
                  <div className="grid grid-cols-3 gap-4 items-center">
                    <div className="bg-background p-4 rounded-lg border border-border text-center">
                      <div className="text-2xl font-bold text-primary">V</div>
                      <div className="text-sm text-muted-foreground">VERATIS</div>
                      <div className="text-xs">Platform</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-primary/20"></div>
                      <div className="text-sm text-primary">connects</div>
                    </div>
                    <div className="bg-background p-4 rounded-lg border border-border text-center">
                      <div className="text-2xl font-bold text-primary">M</div>
                      <div className="text-sm text-muted-foreground">METIS</div>
                      <div className="text-xs">Assessment</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-primary/20"></div>
                      <div className="text-sm text-primary">feeds</div>
                    </div>
                    <div className="bg-background p-4 rounded-lg border border-border text-center">
                      <div className="text-2xl font-bold text-primary">C</div>
                      <div className="text-sm text-muted-foreground">CORTEX</div>
                      <div className="text-xs">Intelligence</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METIS & CORTEX Detail */}
        <section className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto space-y-16">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="bg-accent/5 border border-border p-8 rounded-2xl">
                 <div className="text-primary font-bold text-2xl mb-4">METIS: Automated Security Assessment Engine</div>
                <p className="text-muted-foreground mb-4">
                  METIS coordinates specialized security assessment workflows to support structured evaluations. It breaks down complex security assessments into manageable tasks, ensuring every asset is reviewed with consistent rigor and evidence-based validation.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Recurring external assessments
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Evidence-based validation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Structured findings with confidence levels
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Consistent, high-quality security reporting
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">Intelligence</div>
                <h3 className="text-3xl font-bold">METIS — Automated Security Assessment Engine</h3>
                <p className="text-muted-foreground">
                  METIS coordinates VERATIS's external security assessment workflows, turning observable security signals into structured findings and actionable assessment results.
                </p>
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">Memory</div>
                <h3 className="text-3xl font-bold">CORTEX — Continuous Learning & Adaptive Intelligence</h3>
                <p className="text-muted-foreground">
                  CORTEX helps VERATIS build intelligence from completed assessments, retaining validated observations and remediation insights so previous experience can inform future assessments.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Historical assessment context
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Retention of validated facts
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Knowledge reuse across assessments
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Baseline comparison for meaningful change detection
                  </li>
                </ul>
              </div>
              <div className="bg-accent/5 border border-border p-8 rounded-2xl">
                <div className="text-primary font-bold text-2xl mb-4">CORTEX: Persistent Knowledge Architecture</div>
                <p className="text-muted-foreground text-sm">
                  CORTEX preserves relevant security knowledge and historical assessment context. Instead of treating every scan as a disconnected event, CORTEX retains validated observations and remediation insights, allowing future assessments to build upon existing knowledge.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="w-full py-16 md:py-24 border-t border-border">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Why It Matters to Your Business</h2>
              <p className="text-muted-foreground">Built for security outcomes, not just compliance checkmarks.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <h4 className="font-bold text-primary">Unmatched Continuity</h4>
                <p className="text-sm text-muted-foreground">Historical assessment context helps identify recurring security issues and improve continuity between assessments.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-primary">Deeper Posture Insights</h4>
                <p className="text-sm text-muted-foreground">Clearer understanding of security posture trends helps identify long-term risks.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-primary">Actionable Remediation</h4>
                <p className="text-sm text-muted-foreground">Structured review of security observations leads to more effective remediation guidance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Responsible Security */}
        <section className="w-full py-16 md:py-24 bg-accent/5">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Responsible Security Principles</h2>
            <p className="text-muted-foreground italic">
              "We believe in transparent, evidence-based security. Our technology is designed to enhance human assessment capability, not replace the rigor of expert security verification."
            </p>
            <div className="pt-8">
              <Link
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-bold text-background shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                href="/request-access"
              >
                Request Access for Your Business
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-border px-4 md:px-6 flex flex-col sm:flex-row items-center bg-background">
        <p className="text-xs text-muted-foreground">
          © 2026 VERATIS. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link className="text-xs hover:underline hover:text-primary" href="/terms">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/privacy">
            Privacy Policy
          </Link>
        </nav>
      </footer>
    </div>
  );
}