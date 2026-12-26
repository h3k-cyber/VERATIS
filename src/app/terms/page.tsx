import Link from 'next/link';

export const metadata = {
  title: "Terms of Service | VERATIS",
  description: "Terms of Service for VERATIS security monitoring platform. Please review before using our services.",
};

export default function TermsPage() {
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
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Terms of Service</h1>
            <p className="text-muted-foreground text-sm mt-2">Last updated: December 2026. <strong>This is a draft document requiring legal review.</strong></p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">1. Scope and Limitations</h2>
            <p className="text-muted-foreground text-sm">
              VERATIS provides continuous security monitoring and verification services for small businesses. Our assessments are designed to evaluate security posture against defined criteria. <strong>VERATIS verification is not a guarantee against cyberattacks.</strong> Security assessments are limited to their defined scope and assessment date. New vulnerabilities may emerge after an assessment. VERATIS verification does not endorse a company's business practices or guarantee the legitimacy of its transactions.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">2. Customer Responsibilities</h2>
            <p className="text-muted-foreground text-sm">
              Customers are responsible for maintaining accurate website information, promptly addressing identified security issues, and keeping their applications up-to-date. Customers must provide truthful information when requesting access and agree to the assessment process.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">3. Subscription Conditions</h2>
            <p className="text-muted-foreground text-sm">
              Subscriptions are billed monthly at the rate quoted in the pricing section. Payment is required before access is granted. The subscription automatically renews unless cancelled before the next billing cycle. Access requests are reviewed at VERATIS discretion.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">4. Assessment Limitations</h2>
            <p className="text-muted-foreground text-sm">
              Assessments are conducted through automated means and may not detect all vulnerabilities. Results are indicative, not exhaustive. Certain infrastructure configurations, custom code, or business logic complexities may affect assessment quality. The assessment scope is limited to publicly accessible assets at the time of scanning.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">5. Confidentiality</h2>
            <p className="text-muted-foreground text-sm">
              VERATIS maintains reasonable confidentiality of customer data submitted during the assessment process. However, customers acknowledge that security assessments involve analysis of public-facing systems and findings may be documented for internal review processes.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">6. Suspension and Termination</h2>
            <p className="text-muted-foreground text-sm">
              VERATIS reserves the right to suspend or terminate access for violations of these Terms, non-payment, or suspected fraudulent activity. Customers may terminate their subscription at any time through account settings.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">7. Limitation of Liability</h2>
            <p className="text-muted-foreground text-sm">
              To the maximum extent permitted by law, VERATIS shall not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits, revenue, data, or business. VERATIS total liability shall not exceed the amount paid by the customer for services in the twelve months preceding the claim.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">8. Responsible Use of Verification Badges</h2>
            <p className="text-muted-foreground text-sm">
              Verification badges may only be displayed by verified customers in accordance with the Verification Policy. Badges must not be used in a manner that suggests endorsement beyond the verified security posture at assessment time. Misrepresentation of VERATIS verification status may result in account suspension.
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