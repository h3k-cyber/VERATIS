import Link from 'next/link';

export const metadata = {
  title: "Sample Security Report | VERATIS",
  description: "View a sample VERATIS security assessment report with findings, grades, and remediation guidance.",
};

export default function SampleReportPage() {
  const sampleData = {
    domain: "example-store.com",
    assessmentDate: "December 20, 2026",
    overallScore: 87,
    grade: "B",
    gradeStatus: "eligible",
    categories: [
      { name: "Encryption & Transport Security", score: 95, passed: true, explanation: "TLS 1.3 enforced, HSTS preloaded, valid certificates" },
      { name: "Email Spoofing & Phishing Protection", score: 78, passed: false, explanation: "DMARC policy set to quarantine rather than reject" },
      { name: "Exposed Assets & Misconfigurations", score: 92, passed: true, explanation: "No critical exposed assets; minor configuration warnings" },
      { name: "Browser & Application Hardening", score: 91, passed: true, explanation: "Strong CSP and security headers in place" },
    ],
    findings: [
      {
        id: 1,
        severity: "medium",
        title: "Email Authentication - DMARC Policy Not Enforced",
        remediation: "Update your DMARC policy to 'p=reject' to instruct receiving mail servers to reject emails that fail authentication. This prevents spoofing attacks from reaching your customers' inboxes.",
        description: "The domain's DMARC policy is set to 'quarantine' rather than 'reject'. This allows some spoofed emails to potentially reach recipient inboxes.",
        explanation: "DMARC 'reject' is the strongest policy; 'quarantine' still permits some delivery. The choice depends on your mail flow tolerance.",
        evidence: "Email headers from sent emails indicate DMARC policy is 'quarantine'. Authentication checks show SPF and DKIM pass, but DMARC is not enforced.",
      },
      {
        id: 2,
        severity: "low",
        title: "HTTP Strict Transport Security (HSTS) Missing",
        remediation: "Add the Strict-Transport-Security header with a max-age of at least 31536000 seconds (1 year) to ensure all connections are made over HTTPS.",
        description: "The website does not implement HSTS, which means some visitors might initially connect over HTTP before being redirected to HTTPS.",
        evidence: "HTTP security header scan shows no Strict-Transport-Security header present in responses.",
      },
      {
        id: 3,
        severity: "info",
        title: "Content Security Policy Weak",
        remediation: "Review and tighten CSP directives to remove unnecessary 'unsafe-inline' and 'unsafe-eval' keywords, restricting JavaScript execution to trusted sources only.",
        description: "The Content Security Policy header is present but has overly permissive directives that could be tightened.",
        evidence: "CSP header present: default-src 'self'; script-src 'self' 'unsafe-inline' www.google-analytics.com",
      },
    ],
    scoreExplanation:
      "The overall score of 87/100 is calculated as the weighted average of all assessed categories. The Email Spoofing category (78) pulls down the average, while strong performance in Encryption (95) and Exposure Prevention (92) raises it. Grade B reflects strong security posture with one area requiring attention.",
  };

  const severityStyles = {
    critical: "bg-error/10 text-error border-error/30",
    high: "bg-error/10 text-error border-error/30",
    medium: "bg-warning/10 text-warning border-warning/30",
    low: "bg-primary/10 text-primary border-primary/30",
    info: "bg-muted text-muted-foreground border-border",
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link href="/" className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase text-primary">
          <span className="text-2xl font-bold mr-2">V</span>
          Veratis
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/technology">Technology</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/methodology">Methodology</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">Pricing</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/request-access">Request Access</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-10">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Sample Security Report</h1>
            <p className="text-muted-foreground text-lg">
              Demonstration Data — Fictional domain and findings showing the professional format and quality of VERATIS assessment reports.
            </p>
          </div>

          {/* Assessment Summary Card */}
          <div className="bg-surface-elevated border border-border p-8 rounded-3xl shadow-xl">
            <div className="flex justify-between items-start flex-wrap gap-6">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block">Assessment Overview</span>
                <h2 className="text-2xl font-bold text-foreground font-mono">{sampleData.domain}</h2>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium text-foreground">Assessment Date:</span> {sampleData.assessmentDate}
                </p>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium text-foreground">Scope:</span> External public-facing infrastructure &amp; endpoints
                </p>
              </div>
              <div className="flex items-center gap-6 bg-background/50 p-6 rounded-2xl border border-border">
                <div className="text-center">
                  <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Score</div>
                  <div className="text-3xl font-black text-primary">{sampleData.overallScore} <span className="text-xs font-normal text-muted-foreground">/ 100</span></div>
                </div>
                <div className="h-10 w-px bg-border"></div>
                <div className="text-center">
                  <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Grade</div>
                  <div className="text-3xl font-black text-primary">{sampleData.grade}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-surface-elevated border border-border p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-bold mb-6 text-foreground">Security Categories</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {sampleData.categories.map((cat) => (
                <div key={cat.name} className="bg-background/40 p-5 rounded-2xl border border-border/60 flex flex-col justify-between space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-foreground text-sm">{cat.name}</span>
                    <span className="text-lg font-black text-primary">{cat.score}<span className="text-xs text-muted-foreground">/100</span></span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">{cat.explanation}</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {cat.passed ? '✓ Controls Satisfied' : '⚠️ Action Required'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Findings */}
          <div className="bg-surface-elevated border border-border p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-bold mb-6 text-foreground">Detailed Findings</h2>
            <div className="space-y-6">
              {sampleData.findings.map((finding) => (
                <div key={finding.id} className="bg-background/40 p-6 rounded-2xl border border-border/60 space-y-4">
                  <div className="flex items-start justify-between flex-wrap gap-3">
                    <div className="space-y-1">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${severityStyles[finding.severity as keyof typeof severityStyles]}`}>
                        {finding.severity} Severity
                      </span>
                      <h3 className="text-lg font-bold text-foreground">{finding.title}</h3>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">{finding.description}</p>

                  <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border/50 text-xs">
                    <div className="space-y-1.5 bg-surface-elevated p-4 rounded-xl border border-border">
                      <h4 className="font-bold text-foreground uppercase tracking-wider text-[10px]">Remediation Guidance</h4>
                      <p className="text-muted-foreground leading-relaxed">{finding.remediation}</p>
                    </div>
                    <div className="space-y-1.5 bg-surface-elevated p-4 rounded-xl border border-border">
                      <h4 className="font-bold text-foreground uppercase tracking-wider text-[10px]">Supporting Evidence</h4>
                      <p className="font-mono text-muted-foreground text-[11px] bg-background/50 p-2 rounded border border-border">{finding.evidence}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Score Methodology */}
          <div className="bg-surface-elevated border border-border p-8 rounded-3xl shadow-xl">
            <h3 className="text-xs font-black text-muted-foreground mb-3 uppercase tracking-[0.2em]">Score Methodology</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{sampleData.scoreExplanation}</p>
          </div>

          {/* Request Access CTA */}
          <div className="bg-surface-elevated border border-primary/30 p-8 rounded-3xl shadow-xl text-center space-y-4">
            <h3 className="text-2xl font-bold text-foreground">Ready to benchmark your domain?</h3>
            <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
              Discover your external security posture and receive actionable guidance to strengthen customer confidence.
            </p>
            <div className="pt-2">
              <Link
                href="/request-access"
                className="inline-flex h-14 items-center justify-center rounded-xl bg-primary px-10 text-base font-bold text-primary-foreground shadow-xl shadow-primary/20 hover:opacity-90 active:scale-95 transition-all"
              >
                Request Access
              </Link>
              <p className="text-xs text-muted-foreground mt-3">
                No credit card required.
              </p>
            </div>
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