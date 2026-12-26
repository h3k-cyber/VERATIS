import Link from 'next/link';

export const metadata = {
  title: "VERATIS | Build customer trust with verifiable website security",
  description: "Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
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

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-12 md:py-24">
        <div className="space-y-8 max-w-[1000px] text-left">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal reveal-left">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-balance">
                Build customer trust with verifiable website security.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl leading-relaxed">
                Security you can verify. Trust your customers can see. Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses — no enterprise security team required.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  href="/request-access"
                >
                  Request Access
                </Link>
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-background px-8 text-sm font-bold transition-all hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  href="/sample-report"
                >
                  View a Sample Report & Grade
                </Link>
              </div>
            </div>
            <div className="hidden lg:block reveal reveal-right stagger-1">
              <div className="bg-surface-elevated rounded-2xl p-8 md:p-10 relative overflow-hidden border border-border hover-lift">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50"></div>
                <div className="relative z-10 text-center">
                  <div className="inline-flex items-center justify-center rounded-full bg-primary/10 w-24 h-24 mb-6 border border-primary/20 shadow-inner">
                    <span className="text-3xl font-bold text-primary">V</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Sample Assessment</p>
                    <p className="text-2xl font-bold text-foreground">Grade: B • 87/100</p>
                    <div className="flex justify-center gap-1 mt-4">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <div className="w-2 h-2 rounded-full bg-primary opacity-50"></div>
                      <div className="w-2 h-2 rounded-full bg-primary opacity-20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Trust Section */}
      <section className="w-full py-16 md:py-32 bg-navy">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto">
          <div className="text-center space-y-6 mb-12 reveal reveal-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">Don't let a lack of trust cost you customers.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Your website may be secure. But how would your customers know? Without visible and verifiable security assurances, customers may hesitate before sharing personal information, making purchases, or conducting business online.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-background/40 p-6 rounded-xl border border-border/50 reveal reveal-left stagger-1 hover:border-primary/30 transition-colors">
              <h3 className="font-bold text-lg text-foreground mb-4">Without VERATIS</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3"><span className="text-primary font-bold">×</span><span>Security efforts customers cannot easily verify</span></li>
                <li className="flex items-start gap-3"><span className="text-primary font-bold">×</span><span>Potentially undetected external security risks</span></li>
                <li className="flex items-start gap-3"><span className="text-primary font-bold">×</span><span>Unverifiable trust claims</span></li>
                <li className="flex items-start gap-3"><span className="text-primary font-bold">×</span><span>Potential customer hesitation</span></li>
              </ul>
            </div>
            <div className="bg-background/40 p-6 rounded-xl border border-border/50 reveal reveal-right stagger-1 hover:border-primary/30 transition-colors">
              <h3 className="font-bold text-lg text-foreground mb-4">With VERATIS</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3"><span className="text-emerald font-bold">✓</span><span>Recurring external security assessments</span></li>
                <li className="flex items-start gap-3"><span className="text-emerald font-bold">✓</span><span>Actionable remediation guidance</span></li>
                <li className="flex items-start gap-3"><span className="text-emerald font-bold">✓</span><span>Publicly verifiable security credentials</span></li>
                <li className="flex items-start gap-3"><span className="text-emerald font-bold">✓</span><span>Greater transparency and customer confidence</span></li>
              </ul>
            </div>
          </div>
          <p className="text-center text-xl font-medium text-primary mt-12 reveal reveal-up stagger-2">Turn security into customer confidence.</p>
        </div>
      </section>

      {/* Intelligence at the Core */}
      <section className="w-full py-12 md:py-24 bg-[#0a0e1a]">
        <div className="container px-4 md:px-6 max-w-6xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Intelligence at the Core</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
              Behind VERATIS is an intelligent security architecture designed to combine coordinated assessment, contextual memory and transparent verification.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 rounded-xl bg-[#0f111a] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="text-6xl font-bold uppercase tracking-tighter text-primary/10">METIS</span>
              </div>
              <h3 className="text-2xl font-bold text-primary">METIS</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Automated Security Assessment Engine</p>
              <p className="text-muted-foreground">METIS coordinates VERATIS's external security assessment workflows, turning observable security signals into structured findings and actionable assessment results.</p>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-muted-foreground pt-4">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Recurring assessments</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Evidence-based validation</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Actionable findings</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Consistent results</li>
              </ul>
            </div>
            <div className="p-6 rounded-xl bg-[#0f111a] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="text-6xl font-bold uppercase tracking-tighter text-primary/10">CORTEX</span>
              </div>
              <h3 className="text-2xl font-bold text-primary">CORTEX</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Continuous Learning & Adaptive Intelligence</p>
              <p className="text-muted-foreground">CORTEX helps VERATIS build intelligence from completed assessments, retaining validated observations and remediation insights so previous experience can inform future assessments.</p>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-muted-foreground pt-4">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Historical context</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Knowledge reuse</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Baseline comparison</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Improved accuracy</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link className="text-sm font-semibold text-primary hover:underline underline-offset-4" href="/technology">
              Learn more about our technology →
            </Link>
          </div>
        </div>
      </section>

      {/* Sample Report / Certificate Preview */}
      <section className="w-full py-12 md:py-24 bg-[#0f111a]">
        <div className="container px-4 md:px-6 max-w-6xl mx-auto">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="group bg-[#0f111a] p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <h2 className="text-2xl font-bold mb-4 text-foreground">View Sample Report</h2>
              <p className="text-muted-foreground mb-4">
                See a realistic demonstration of a VERATIS security assessment report with findings, grades and remediation guidance.
              </p>
              <span className="text-primary font-medium">View Sample Report →</span>
            </div>
            <div className="group bg-[#0f111a] p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <h2 className="text-2xl font-bold mb-4 text-foreground">View Sample Certificate</h2>
              <p className="text-muted-foreground mb-4">
                See how VERATIS verification badges appear in practice and how customers can verify authenticity.
              </p>
              <span className="text-primary font-medium">View Sample Certificate →</span>
            </div>
          </div>
        </div>
      </section>

      {/* What We Check Every Week */}
      <section className="w-full py-12 md:py-24 bg-[#0a0e1a]">
        <div className="container px-4 md:px-6 max-w-6xl">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What We Check Every Week</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
              VERATIS assesses your authorized public-facing infrastructure from an external security perspective.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-[#0d1522] p-4 rounded-lg border-border">
              <h3 className="font-semibold text-foreground mb-3">Encryption & Transport Security</h3>
              <p className="text-sm text-muted-foreground">
                VERATIS checks SSL/TLS certificate validity, HTTPS enforcement, and transport encryption configuration to protect information in transit.
              </p>
            </div>
            <div className="bg-[#0d1522] p-4 rounded-lg border-border">
              <h3 className="font-semibold text-foreground mb-3">Email Spoofing & Phishing Protection</h3>
              <p className="text-sm text-muted-foreground">
                We assess SPF, DKIM, and DMARC configurations to reduce the risk of email spoofing and impersonation attacks.
              </p>
            </div>
            <div className="bg-[#0d1522] p-4 rounded-lg border-border">
              <h3 className="font-semibold text-foreground mb-3">Exposed Assets & Misconfigurations</h3>
              <p className="text-sm text-muted-foreground">
                We identify unintentionally exposed public resources, configuration weaknesses, and externally visible infrastructure risks.
              </p>
            </div>
            <div className="bg-[#0d1522] p-4 rounded-lg border-border">
              <h3 className="font-semibold text-foreground mb-3">Browser & Application Hardening</h3>
              <p className="text-sm text-muted-foreground">
                We check Content Security Policy, HSTS, X-Frame-Options, and other HTTP security headers to evaluate your external security posture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Security Grading */}
      <section className="w-full py-12 md:py-24 bg-[#10151f]">
        <div className="container px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">How Your Security Grade Works</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg border-border">
              <thead>
                <tr className="bg-[#151d2c]">
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Grade</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Meaning</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Badge Eligibility</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border">
                  <td className="px-6 py-3 font-bold text-emerald-600">A / A+</td>
                  <td className="px-6 py-3 text-muted-foreground">Meets applicable high-grade criteria, with no detected disqualifying high-severity findings within the assessed scope.</td>
                  <td className="px-6 py-3">Eligible</td>
                </tr>
                <tr className="border-t border-border bg-[#151d2c]">
                  <td className="px-6 py-3 font-bold text-emerald-500">B</td>
                  <td className="px-6 py-3 text-muted-foreground">Meets minimum verification criteria but has identified improvement opportunities.</td>
                  <td className="px-6 py-3">Eligible where permitted by policy</td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-6 py-3 font-bold text-amber-500">C or Lower</td>
                  <td className="px-6 py-3 text-muted-foreground">Does not meet applicable verification requirements.</td>
                  <td className="px-6 py-3">Not eligible or suspended</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-muted-foreground text-center max-w-2xl">
            A high grade indicates strong security posture assessment results, not the absence of all vulnerabilities. Grades are based on verified findings within the assessment scope at the time of evaluation.
          </p>
        </div>
      </section>

      {/* Evidence-Based Validation */}
      <section className="w-full py-12 md:py-24 bg-[#121a28]">
        <div className="container px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Evidence-Based Validation</h2>
          <p className="text-muted-foreground text-lg text-center mb-6">
            VERATIS uses multiple validation mechanisms to reduce false positives:
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-[#141d24] p-4 rounded-lg border-border">
              <h3 className="font-bold mb-3">Evidence Requirements</h3>
              <p className="text-sm text-muted-foreground">Each finding requires supporting evidence from our assessment. We distinguish between observations, possible issues, and confirmed findings.</p>
            </div>
            <div className="bg-[#141d24] p-4 rounded-lg border-border">
              <h3 className="font-bold mb-3">Confidence Levels</h3>
              <p className="text-sm text-muted-foreground">Findings include confidence ratings to help you understand the reliability of each assessment result.</p>
            </div>
            <div className="bg-[#141d24] p-4 rounded-lg border-border">
              <h3 className="font-bold mb-3">Historical Comparison</h3>
              <p className="text-sm text-muted-foreground">CORTEX enables baseline comparison, helping you see whether security posture is improving or degrading over time.</p>
            </div>
            <div className="bg-[#141d24] p-4 rounded-lg border-border">
              <h3 className="font-bold mb-3">Cross-Checking</h3>
              <p className="text-sm text-muted-foreground">Multiple validation mechanisms help ensure findings are real and not false alarms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="w-full py-12 md:py-24 bg-[#161d29]">
        <div className="container px-4 md:px-6 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Professional security verification and continuous monitoring for growing businesses.
          </p>
          <div className="max-w-md mx-auto bg-[#1a2434] border-border p-8 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary/20 text-primary/50 text-xs font-bold px-3 py-1 rounded-bl">
              POPULAR
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Standard Plan</h3>
              <p className="text-muted-foreground text-sm mt-1">For small e-commerce and SaaS companies.</p>
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold text-primary">₹1,000</span>
                <span className="text-muted-foreground ml-2">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center">✓ Weekly security assessments</li>
                <li className="flex items-center">✓ Transparent scoring &amp; grade</li>
                <li className="flex items-center">Eligibility for a publicly verifiable VERATIS security badge.</li>
                <li className="text-xs text-muted-foreground">
                  Verification badges are awarded only when the assessed website meets VERATIS's defined security requirements. Subscription payment does not guarantee verification.
                </li>
                <li className="flex items-center">✓ Clear remediation guidance</li>
                <li className="flex items-center">✓ Dedicated support</li>
              </ul>
              <Link
                href="/request-access"
                className="block text-center bg-primary text-primary-foreground font-bold py-3 rounded hover:bg-primary/90 transition-colors"
              >
                Request Access
              </Link>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                No credit card required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="w-full py-12 md:py-24 bg-[#1a2130]">
        <div className="container px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Frequently Asked Questions</h2>
          <div className="grid gap-6">
            <details className="bg-[#1e2535] p-4 rounded-lg border-border">
              <summary className="font-medium text-foreground cursor-pointer">What does VERATIS assess?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                VERATIS assesses your public-facing infrastructure from an external security perspective. We check SSL/TLS configuration, email authentication (SPF/DKIM/DMARC), exposed assets, security headers, and other observable security configurations.
              </p>
            </details>
            <details className="bg-[#1e2535] p-4 rounded-lg border-border">
              <summary className="font-medium text-foreground cursor-pointer">Who is VERATIS designed for?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                VERATIS is built for growing businesses - e-commerce sites, SaaS companies, and other organizations that need continuous external security monitoring without the complexity of enterprise security teams.
              </p>
            </details>
            <details className="bg-[color_21] p-4 rounded-lg border border-border">
              <summary className="font-medium text-foreground cursor-pointer">How frequently are assessments performed?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                Assessments are performed weekly for active subscriptions. The verification badge reflects the latest assessment results and is automatically updated based on ongoing monitoring.
              </p>
            </details>
            <details className="bg-[color_21] p-4 rounded-lg border border-border">
              <summary className="font-medium text-foreground cursor-pointer">What does the verification badge mean?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                The VERATIS Verified badge indicates that your domain met our predefined security assessment criteria at the time of evaluation. You can verify the badge's authenticity by clicking it or visiting veratis.tech/verify/[code].
              </p>
            </details>
            <details className="bg-[color_21] p-4 rounded-lg border border-border">
              <summary className="font-medium text-foreground cursor-pointer">Does verification guarantee complete security?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                No. VERATIS verification does not guarantee immunity from cyber threats or undiscovered vulnerabilities. It confirms that specific assessed criteria were met at the time of evaluation. Security is an ongoing process.
              </p>
            </details>
            <details className="bg-[color_21] p-4 rounded-lg border border-border">
              <summary className="font-medium text-foreground cursor-pointer">Does assessment require internal server access?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                No. VERATIS conducts external security assessments only. We test from the public internet perspective without requiring VPN access, internal credentials, or agent installations on your servers.
              </p>
            </details>
            <details className="bg-[color_21] p-4 rounded-lg border border-border">
              <summary className="font-medium text-foreground cursor-pointer">What happens after requesting access?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                Our team will review your application and contact you via email once approved. You'll gain access to our platform where you can manage your assessed domains, view assessment results, and download verification badges.
              </p>
            </details>
            <details className="bg-[color_21] p-4 rounded-lg border border-border">
              <summary className="font-medium text-foreground cursor-pointer">What happens if my website fails verification?</summary>
              <p className="mt-2 text-muted-foreground text-sm">
                If your website does not meet the verification criteria, you'll receive detailed findings and remediation guidance. You can address the issues and request reassessment at any time. Verification status is automatically updated upon reassessment.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full py-12 md:py-24 bg-[#1a2130] border-t border-border">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to benchmark your domain?</h2>
          <p className="text-muted-foreground text-lg mb-6">
            Discover your external security posture and receive actionable guidance to strengthen customer confidence.
          </p>
          <Link
            href="/request-access"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Request Access
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">
            No credit card required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-border px-4 md:px-6 flex flex-col sm:flex-row items-center">
        <p className="text-xs text-muted-foreground">
          © 2026 VERATIS. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link className="text-xs hover:underline hover:text-primary" href="/technology">Technology</Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/terms">Terms of Service</Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/privacy">Privacy Policy</Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/verification-policy">Verification Policy</Link>
          <Link className="text-xs hover:underline hover:text-primary" href="/badge-usage-policy">Badge Usage Policy</Link>
        </nav>
      </footer>
    </div>
  );
}