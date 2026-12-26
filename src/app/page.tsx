import Link from 'next/link';
import HeroVisualization from '@/components/HeroVisualization';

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
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-32">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text Column (~55% -> col-span-7) */}
            <div className="lg:col-span-7 reveal reveal-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald animate-pulse"></span>
                Digital Security for Everyone
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold tracking-tight text-foreground leading-[1.1] text-balance">
                Build customer trust with <span className="text-primary underline decoration-primary/30 underline-offset-8">verifiable website security</span>.
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[640px]">
                Security you can verify. Trust your customers can see. Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses — no enterprise security team required.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex flex-col">
                  <Link
                    className="inline-flex h-14 items-center justify-center rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-center"
                    href="/request-access"
                  >
                    Request Access
                  </Link>
                  <span className="text-xs text-muted-foreground mt-2 text-center sm:text-left">
                    No credit card required.
                  </span>
                </div>
                <Link
                  className="inline-flex h-14 items-center justify-center rounded-xl border border-border bg-surface-elevated px-8 text-base font-bold text-foreground transition-all hover:bg-muted hover:border-primary/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-center"
                  href="/sample-report"
                >
                  View a Sample Report & Grade
                </Link>
              </div>
            </div>

            {/* Visual Column (~45% -> col-span-5) */}
            <div className="lg:col-span-5 reveal reveal-right stagger-1">
              <HeroVisualization />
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
      <section className="w-full py-16 md:py-32 bg-background">
        <div className="container px-4 md:px-6 max-w-6xl">
          <div className="text-center space-y-6 mb-16 reveal reveal-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">Intelligence at the Core</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
              Behind VERATIS is an intelligent security architecture designed to combine coordinated assessment, contextual memory and transparent verification.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="p-8 rounded-2xl bg-surface-elevated border border-border relative overflow-hidden group hover-lift reveal reveal-left stagger-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="text-7xl font-bold uppercase tracking-tighter text-primary">METIS</span>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-1">METIS</h3>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Automated Security Assessment Engine</p>
              <p className="text-muted-foreground leading-relaxed mb-6">METIS coordinates VERATIS's external security assessment workflows, turning observable security signals into structured findings and actionable assessment results.</p>
              <ul className="grid grid-cols-2 gap-3 text-xs font-semibold text-muted-foreground pt-4 border-t border-border/50">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Recurring assessments</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Evidence-based validation</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Actionable findings</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Consistent results</li>
              </ul>
            </div>
            <div className="p-8 rounded-2xl bg-surface-elevated border border-border relative overflow-hidden group hover-lift reveal reveal-right stagger-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="text-7xl font-bold uppercase tracking-tighter text-primary">CORTEX</span>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-1">CORTEX</h3>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Continuous Learning & Adaptive Intelligence</p>
              <p className="text-muted-foreground leading-relaxed mb-6">CORTEX helps VERATIS build intelligence from completed assessments, retaining validated observations and remediation insights so previous experience can inform future assessments.</p>
              <ul className="grid grid-cols-2 gap-3 text-xs font-semibold text-muted-foreground pt-4 border-t border-border/50">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Historical context</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Knowledge reuse</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Baseline comparison</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Improved accuracy</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center reveal reveal-up stagger-2">
            <Link className="text-sm font-semibold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1" href="/technology">
              Learn more about our technology <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Sample Report / Certificate Preview */}
      <section className="w-full py-16 md:py-24 bg-navy">
        <div className="container px-4 md:px-6 max-w-6xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            <Link href="/sample-report" className="block group">
              <div className="h-full bg-surface-elevated p-8 rounded-2xl border border-border hover:border-primary/50 transition-all hover-lift reveal reveal-left stagger-1">
                <h2 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">View Sample Report</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  See a realistic demonstration of a VERATIS security assessment report with findings, grades and remediation guidance.
                </p>
                <span className="text-primary font-bold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">View Sample Report →</span>
              </div>
            </Link>
            <Link href="/sample-certificate" className="block group">
              <div className="h-full bg-surface-elevated p-8 rounded-2xl border border-border hover:border-primary/50 transition-all hover-lift reveal reveal-right stagger-1">
                <h2 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">View Sample Certificate</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  See how VERATIS verification badges appear in practice and how customers can verify authenticity.
                </p>
                <span className="text-primary font-bold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">View Sample Certificate →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* What We Check Every Week */}
      <section className="w-full py-16 md:py-32 bg-background">
        <div className="container px-4 md:px-6 max-w-6xl">
          <div className="text-center space-y-6 mb-12 reveal reveal-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">What We Check Every Week</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
              VERATIS assesses your authorized public-facing infrastructure from an external security perspective.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover:border-primary/40 transition-all reveal reveal-left stagger-1">
              <h3 className="font-bold text-lg text-foreground mb-3">Encryption & Transport Security</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                VERATIS checks SSL/TLS certificate validity, HTTPS enforcement, and transport encryption configuration to protect information in transit.
              </p>
            </div>
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover:border-primary/40 transition-all reveal reveal-right stagger-1">
              <h3 className="font-bold text-lg text-foreground mb-3">Email Spoofing & Phishing Protection</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We assess SPF, DKIM, and DMARC configurations to reduce the risk of email spoofing and impersonation attacks.
              </p>
            </div>
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover:border-primary/40 transition-all reveal reveal-left stagger-2">
              <h3 className="font-bold text-lg text-foreground mb-3">Exposed Assets & Misconfigurations</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We identify unintentionally exposed public resources, configuration weaknesses, and externally visible infrastructure risks.
              </p>
            </div>
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover:border-primary/40 transition-all reveal reveal-right stagger-2">
              <h3 className="font-bold text-lg text-foreground mb-3">Browser & Application Hardening</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We check Content Security Policy, HSTS, X-Frame-Options, and other HTTP security headers to evaluate your external security posture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Security Grading */}
      <section className="w-full py-16 md:py-32 bg-navy">
        <div className="container px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground sm:text-4xl md:text-5xl reveal reveal-up">How Your Security Grade Works</h2>
          <div className="overflow-x-auto reveal reveal-up stagger-1">
            <table className="min-w-full rounded-2xl overflow-hidden border border-border">
              <thead>
                <tr className="bg-surface-elevated">
                  <th className="px-6 py-4 text-left font-bold text-foreground">Grade</th>
                  <th className="px-6 py-4 text-left font-bold text-foreground">Meaning</th>
                  <th className="px-6 py-4 text-left font-bold text-foreground">Badge Eligibility</th>
                </tr>
              </thead>
              <tbody className="bg-background/40">
                <tr className="border-t border-border hover:bg-background/60 transition-colors">
                  <td className="px-6 py-4 font-bold text-emerald">A / A+</td>
                  <td className="px-6 py-4 text-muted-foreground">Meets applicable high-grade criteria, with no detected disqualifying high-severity findings within the assessed scope.</td>
                  <td className="px-6 py-4 font-semibold text-emerald">Eligible</td>
                </tr>
                <tr className="border-t border-border bg-surface-elevated/30 hover:bg-surface-elevated/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-primary">B</td>
                  <td className="px-6 py-4 text-muted-foreground">Meets minimum verification criteria but has identified improvement opportunities.</td>
                  <td className="px-6 py-4 font-semibold text-primary">Eligible where permitted</td>
                </tr>
                <tr className="border-t border-border hover:bg-background/60 transition-colors">
                  <td className="px-6 py-4 font-bold text-orange-500">C or Lower</td>
                  <td className="px-6 py-4 text-muted-foreground">Does not meet applicable verification requirements.</td>
                  <td className="px-6 py-4 font-semibold text-muted-foreground">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-sm text-muted-foreground text-center max-w-2xl mx-auto reveal reveal-up stagger-2">
            A high grade indicates strong security posture assessment results, not the absence of all vulnerabilities. Grades are based on verified findings within the assessment scope at the time of evaluation.
          </p>
        </div>
      </section>

      {/* Evidence-Based Validation */}
      <section className="w-full py-16 md:py-32 bg-background">
        <div className="container px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground sm:text-4xl reveal reveal-up">Evidence-Based Validation</h2>
          <p className="text-muted-foreground text-lg text-center mb-12 reveal reveal-up stagger-1">
            VERATIS uses multiple validation mechanisms to reduce false positives:
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover-lift reveal reveal-left stagger-1">
              <h3 className="font-bold text-xl mb-4 text-foreground">Evidence Requirements</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Each finding requires supporting evidence from our assessment. We distinguish between observations, possible issues, and confirmed findings.</p>
            </div>
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover-lift reveal reveal-right stagger-1">
              <h3 className="font-bold text-xl mb-4 text-foreground">Confidence Levels</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Findings include confidence ratings to help you understand the reliability of each assessment result.</p>
            </div>
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover-lift reveal reveal-left stagger-2">
              <h3 className="font-bold text-xl mb-4 text-foreground">Historical Comparison</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">CORTEX enables baseline comparison, helping you see whether security posture is improving or degrading over time.</p>
            </div>
            <div className="bg-surface-elevated p-8 rounded-2xl border border-border hover-lift reveal reveal-right stagger-2">
              <h3 className="font-bold text-xl mb-4 text-foreground">Cross-Checking</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Multiple validation mechanisms help ensure findings are real and not false alarms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="w-full py-16 md:py-32 bg-navy">
        <div className="container px-4 md:px-6 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground sm:text-4xl reveal reveal-up">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg mb-12 reveal reveal-up stagger-1">
            Professional security verification and continuous monitoring for growing businesses.
          </p>
          <div className="max-w-md mx-auto bg-surface-elevated border border-primary/20 p-8 rounded-2xl relative overflow-hidden shadow-2xl reveal reveal-up stagger-2 hover-lift">
            <div className="absolute top-0 right-0 bg-primary/20 text-primary text-[10px] font-black px-4 py-1 rounded-bl-xl tracking-tighter uppercase">
              POPULAR
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Standard Plan</h3>
                <p className="text-muted-foreground text-sm mt-1">For small e-commerce and SaaS companies.</p>
              </div>
              <div className="flex items-baseline justify-center">
                <span className="text-5xl font-bold text-primary">₹1,000</span>
                <span className="text-muted-foreground ml-2">/ month</span>
              </div>
              <ul className="space-y-4 text-sm text-muted-foreground text-left py-6 border-y border-border/50">
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Weekly security assessments</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Transparent scoring &amp; grade</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Eligibility for a publicly verifiable VERATIS security badge</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Clear remediation guidance</span>
                </li>
              </ul>
              <Link
                href="/request-access"
                className="block w-full text-center bg-primary text-primary-foreground font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Request Access
              </Link>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                No credit card required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="w-full py-16 md:py-32 bg-background">
        <div className="container px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground sm:text-4xl reveal reveal-up">Frequently Asked Questions</h2>
          <div className="grid gap-4 reveal reveal-up stagger-1">
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                What does VERATIS assess?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                VERATIS assesses your public-facing infrastructure from an external security perspective. We check SSL/TLS configuration, email authentication (SPF/DKIM/DMARC), exposed assets, security headers, and other observable security configurations.
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                Who is VERATIS designed for?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                VERATIS is built for growing businesses - e-commerce sites, SaaS companies, and other organizations that need continuous external security monitoring without the complexity of enterprise security teams.
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                How frequently are assessments performed?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                Assessments are performed weekly for active subscriptions. The verification badge reflects the latest assessment results and is automatically updated based on ongoing monitoring.
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                What does the verification badge mean?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                The VERATIS Verified badge indicates that your domain met our predefined security assessment criteria at the time of evaluation. You can verify the badge's authenticity by clicking it or visiting veratis.tech/verify/[code].
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                Does verification guarantee complete security?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                No. VERATIS verification does not guarantee immunity from cyber threats or undiscovered vulnerabilities. It confirms that specific assessed criteria were met at the time of evaluation. Security is an ongoing process.
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                Does assessment require internal server access?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                No. VERATIS conducts external security assessments only. We test from the public internet perspective without requiring VPN access, internal credentials, or agent installations on your servers.
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                What happens after requesting access?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                Our team will review your application and contact you via email once approved. You'll gain access to our platform where you can manage your assessed domains, view assessment results, and download verification badges.
              </p>
            </details>
            <details className="bg-surface-elevated p-5 rounded-xl border border-border group transition-all">
              <summary className="font-bold text-foreground cursor-pointer list-none flex justify-between items-center group-open:mb-4">
                What happens if my website fails verification?
                <span className="text-primary transition-transform group-open:rotate-180">↓</span>
              </summary>
              <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                If your website does not meet the verification criteria, you'll receive detailed findings and remediation guidance. You can address the issues and request reassessment at any time. Verification status is automatically updated upon reassessment.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full py-16 md:py-32 bg-navy border-t border-border">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground sm:text-4xl md:text-5xl reveal reveal-up">Ready to benchmark your domain?</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto reveal reveal-up stagger-1">
            Discover your external security posture and receive actionable guidance to strengthen customer confidence.
          </p>
          <div className="reveal reveal-up stagger-2">
            <Link
              href="/request-access"
              className="inline-flex h-14 items-center justify-center rounded-xl bg-primary px-10 text-base font-bold text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Request Access
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required.
            </p>
          </div>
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