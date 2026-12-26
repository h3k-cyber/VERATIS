import Link from 'next/link';

export const metadata = {
  title: "Verification Policy | VERATIS",
  description: "Policy governing VERATIS security verification badges and criteria.",
};

export default function VerificationPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link href="/" className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase text-primary">
          Veratis
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/technology">Technology</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/methodology">Methodology</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">Pricing</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Verification Policy</h1>
            <p className="text-muted-foreground text-sm mt-2">Last updated: December 2026. <strong>This is a draft document requiring legal review.</strong></p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">1. Badge Eligibility</h2>
            <p className="text-muted-foreground text-sm">
              VERATIS verification badges are awarded solely based on objective security posture assessments conducted through our methodology. Subscription payment provides access to assessments and monitoring but <strong>does not guarantee verification</strong>. A verified status requires meeting defined criteria across all applicable assessment categories without critical open vulnerabilities.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">2. Validity and Expiration</h2>
            <p className="text-muted-foreground text-sm">
              Badges are tied to active assessments and regular continuous monitoring. If a customer fails to maintain security standards, or if their subscription lapses, verification status is automatically revoked or suspended. Badges are valid for one year from the date of issuance.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">3. Scope Limitation</h2>
            <p className="text-muted-foreground text-sm">
              Verification certifies the security posture of the specifically designated asset at the time of assessment. It does not certify unmonitored subdomains, third-party services, offline infrastructure, or future deployments. Assessments are limited to publicly accessible assets at the time of scanning.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">4. Assessment Limitations</h2>
            <p className="text-muted-foreground text-sm">
              VERATIS verification indicates that assessed criteria were met at the time of evaluation. It does not guarantee immunity from cyber threats, undiscovered vulnerabilities, or future security incidents. Assessment results are evidence-based and include confidence levels for each finding.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">5. Badge Verification</h2>
            <p className="text-muted-foreground text-sm">
              Visitors can verify badge authenticity by clicking the badge or visiting the official VERATIS verification page. Only badges displayed on the verified domain are considered authentic. Static trust seals can be copied; the verification process confirms domain ownership and current assessment status.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-border px-4 md:px-6 flex flex-col sm:flex-row items-center bg-background">
        <p className="text-xs text-muted-foreground">
          © 2026 VERATIS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}