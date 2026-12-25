import Link from 'next/link';

export default function HomePage() {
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
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/login">
            Login
          </Link>
          <Link
            className="text-sm font-medium bg-primary text-primary-foreground px-4 py-1.5 rounded hover:bg-primary/90 transition-colors"
            href="/request-access"
          >
            Request Access
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="space-y-8 max-w-[800px] text-center">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Digital security <span className="text-primary">for everyone.</span>
          </h1>
          <p className="text-xs text-muted-foreground/70 inline-block px-3 py-1 rounded-full bg-muted/50">
            Powered by METIS &amp; Cortex
          </p>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Continuous security monitoring, transparent scoring, and verifiable badges for small businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              href="/request-access"
            >
              Request Access
            </Link>
            <Link
              className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              href="/methodology"
            >
              Explore Our Methodology
            </Link>
          </div>
        </div>
      </section>

      {/* Intelligence at the Core */}
      <section className="w-full py-12 md:py-24 bg-accent/5 border-t border-border">
        <div className="container px-4 md:px-6 max-w-6xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Intelligence at the Core</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
              Behind VERATIS is an intelligent security architecture designed to combine coordinated assessment, contextual memory and transparent verification.
            </p>
          </div>
          <div className="grid gap-12 sm:grid-cols-2">
            <div className="p-8 border border-border rounded-xl space-y-4 bg-background relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl font-bold uppercase tracking-tighter">METIS</span>
              </div>
              <h3 className="text-2xl font-bold text-primary">METIS</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Multi-Agent Security Intelligence</p>
              <p className="text-muted-foreground">
                METIS coordinates specialized intelligence workflows to support structured security assessments, evidence review and consistent security reporting.
              </p>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-muted-foreground pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Coordinated intelligence
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Structured workflows
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Evidence-based validation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Consistent reporting
                </li>
              </ul>
            </div>
            <div className="p-8 border border-border rounded-xl space-y-4 bg-background relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl font-bold uppercase tracking-tighter">CORTEX</span>
              </div>
              <h3 className="text-2xl font-bold text-primary">CORTEX</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Persistent Security Knowledge</p>
              <p className="text-muted-foreground">
                Cortex is designed to preserve relevant security knowledge and historical assessment context, helping future assessments build upon previously reviewed information.
              </p>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-muted-foreground pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Persistent memory
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Historical insights
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Knowledge retention
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Context-aware support
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-16 text-center">
            <Link className="text-sm font-semibold text-primary hover:underline underline-offset-4" href="/technology">
              Learn more about our technology →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-12 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 border border-border rounded-lg space-y-2">
              <h3 className="text-xl font-bold text-primary">Continuous Monitoring</h3>
              <p className="text-muted-foreground text-sm">Automated weekly assessments to ensure your posture remains strong.</p>
            </div>
            <div className="p-6 border border-border rounded-lg space-y-2">
              <h3 className="text-xl font-bold text-primary">Transparent Scores</h3>
              <p className="text-muted-foreground text-sm">Understand exactly where you stand with clear grades.</p>
            </div>
            <div className="p-6 border border-border rounded-lg space-y-2">
              <h3 className="text-xl font-bold text-primary">Public Verification</h3>
              <p className="text-muted-foreground text-sm">Build trust with verifiable security badges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-border px-4 md:px-6 flex flex-col sm:flex-row items-center">
        <p className="text-xs text-muted-foreground">
          © 2026 VERATIS. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link className="text-xs hover:underline hover:text-primary" href="/technology">
            Technology
          </Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/terms">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/verification-policy">
            Verification Policy
          </Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/badge-usage-policy">
            Badge Usage Policy
          </Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/vulnerability-disclosure">
            Vulnerability Disclosure
          </Link>
        </nav>
      </footer>
    </div>
  );
}