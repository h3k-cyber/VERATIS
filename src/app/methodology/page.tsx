import Link from 'next/link';

export const metadata = {
  title: "Assessment Methodology | VERATIS",
  description: "Understand VERATIS's security assessment methodology, validation controls, and grading criteria.",
};

export default function MethodologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link href="/" className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase text-primary">
          Veratis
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

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl space-y-8">
        <h1 className="text-4xl font-bold tracking-tighter text-foreground">Assessment Methodology</h1>
        <p className="text-muted-foreground text-lg">
          VERATIS provides rigorous, continuous security verification tailored for growing businesses. Our assessment lifecycle uses METIS for structured security evaluations and CORTEX for historical context and continuity.
        </p>

        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold text-foreground">The Assessment Lifecycle</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-accent/5 border border-border p-4 rounded text-sm text-muted-foreground">
              <strong>1. Assessment Planning:</strong> METIS initializes assessment scopes based on CORTEX historical context.
            </div>
            <div className="bg-accent/5 border border-border p-4 rounded text-sm text-muted-foreground">
              <strong>2. Structured Evaluation:</strong> METIS coordinates specialized security checks across infrastructure and configurations.
            </div>
            <div className="bg-accent/5 border border-border p-4 rounded text-sm text-muted-foreground">
              <strong>3. Evidence Review:</strong> Security observations are validated against rigorous criteria with confidence scoring.
            </div>
            <div className="bg-accent/5 border border-border p-4 rounded text-sm text-muted-foreground">
              <strong>4. Contextual Knowledge:</strong> CORTEX retains insights for future verification and continuous monitoring.
            </div>
            <div className="bg-accent/5 border border-border p-4 rounded text-sm text-muted-foreground">
              <strong>5. Security Scoring:</strong> Our deterministic engine calculates posture scores and assigns letter grades (A, B, C, etc.).
            </div>
            <div className="bg-accent/5 border border-border p-4 rounded text-sm text-muted-foreground">
              <strong>6. Reporting &amp; Reassessment:</strong> Transparent reports and verifiable badges are issued, followed by periodic reassessment.
            </div>
          </div>
        </section>

        <h2 className="text-2xl font-bold text-foreground pt-8">Assessment Categories</h2>
        <div className="space-y-6">
          <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-foreground">1. Encryption & Transport Security</h3>
            <p className="text-muted-foreground text-sm">
              Checking SSL/TLS certificate validity, HTTPS enforcement, and transport encryption configuration to protect information in transit.
            </p>
          </div>
          <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-foreground">2. Email Spoofing & Phishing Protection</h3>
            <p className="text-muted-foreground text-sm">
              Assessing SPF, DKIM, and DMARC configurations to reduce the risk of email spoofing and impersonation attacks.
            </p>
          </div>
          <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-foreground">3. Exposed Assets & Misconfigurations</h3>
            <p className="text-muted-foreground text-sm">
              Identifying unintentionally exposed public resources, configuration weaknesses, and externally visible infrastructure risks.
            </p>
          </div>
          <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-2">
            <h3 className="text-xl font-bold text-foreground">4. Browser & Application Hardening</h3>
            <p className="text-muted-foreground text-sm">
              Checking Content Security Policy, HSTS, X-Frame-Options, and other HTTP security headers to evaluate external security posture.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-foreground">Security Grading</h2>
        <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-4">
          <p className="text-muted-foreground">
            Our grading system reflects the security posture assessment results:
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-foreground">Grade</th>
                <th className="text-left py-2 text-foreground">Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2 font-bold text-emerald-600">A / A+</td>
                <td className="py-2 text-muted-foreground">Meets high-grade criteria with no critical findings in assessed scope</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 font-bold text-emerald-500">B</td>
                <td className="py-2 text-muted-foreground">Meets minimum criteria but has room for improvement</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 font-bold text-amber-500">C or Lower</td>
                <td className="py-2 text-muted-foreground">Does not meet verification requirements</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold text-foreground">Verification Status Display</h2>
        <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-4">
          <p className="text-muted-foreground">
            The verification status on certificates reflects the assessment results:
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <span className="font-medium text-emerald-600">Verified</span> - Emerald indicator: Domain meets verification criteria
            </li>
            <li>
              <span className="font-medium text-amber-500">Verification Pending</span> - Amber indicator: Assessment in progress
            </li>
            <li>
              <span className="font-medium text-orange-500">Expired</span> - Orange indicator: Assessment past expiration date
            </li>
            <li>
              <span className="font-medium text-red-500">Revoked</span> - Red indicator: Verification status withdrawn
            </li>
          </ul>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/technology"
            className="text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            Learn more about our technology →
          </Link>
        </div>
      </main>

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
          <Link className="text-xs hover:underline hover:text-primary" href="/verification-policy">
            Verification Policy
          </Link>
        </nav>
      </footer>
    </div>
  );
}