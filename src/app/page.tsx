import Link from 'next/link';

export const metadata = {
  title: "VERATIS | Build customer trust with verifiable website security",
  description: "Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link href="/" className="flex items-center justify-center">
          <span className="font-bold text-xl tracking-tighter uppercase text-primary">Veratis</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/technology">Technology</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/methodology">Methodology</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">Pricing</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/request-access">Request Access</Link>
        </nav>
      </header>

      <main className="flex-1 container px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-8">
          VERATIS - Security Verification Platform
        </h1>
        <p className="text-center text-muted-foreground mb-8">
          Professional security verification for growing businesses
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3>Sample Report</h3>
            <Link href="/sample-report" className="text-primary">
              View Sample Report
            </Link>
          </div>
          <div>
            <h3>Sample Certificate</h3>
            <Link href="/sample-certificate" className="text-primary">
              View Sample Certificate
            </Link>
          </div>
          <div>
            <h3>Pricing</h3>
            <Link href="/pricing" className="text-primary">
              View Pricing
            </Link>
          </div>
        </div>

        <footer className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 VERATIS. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}