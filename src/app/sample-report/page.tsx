'use client';

import Link from 'next/link';

export default function SampleReportPage() {
  // Sample assessment data (fictional)
  const sampleData = {
    domain: "example-store.com",
    assessmentDate: "December 20, 2026",
    overallScore: 87,
    grade: "B",
    gradeStatus: "eligible",
    categories: [
      { name: "Encryption & Transport Security", score: 95, passed: true },
      { name: "Email Spoofing & Phishing Protection", score: 78, passed: false },
      { name: "Exposed Assets & Misconfigurations", score: 92, passed: true },
      { name: "Browser & Application Hardening", score: 91, passed: true },
    ],
    findings: [
      {
        id: 1,
        severity: "medium",
        confidence: "high",
        title: "Email Authentication - DMARC Policy Not Enforced",
        description: "The domain's DMARC policy is set to 'quarantine' rather than 'reject'. This allows some spoofed emails to potentially reach recipient inboxes.",
        remediation: "Update your DMARC policy to 'p=reject' to instruct receiving mail servers to reject emails that fail authentication. This prevents spoofing attacks from reaching your customers' inboxes.",
        evidence: "Email headers from sent emails indicate DMARC policy is 'quarantine'. Authentication checks show SPF and DKIM pass, but DMARC is not enforced.",
      },
      {
        id: 2,
        severity: "low",
        confidence: "high",
        title: "HTTP Strict Transport Security (HSTS) Missing",
        description: "The website does not implement HSTS, which means some visitors might initially connect over HTTP before being redirected to HTTPS.",
        remediation: "Add the Strict-Transport-Security header with a max-age of at least 31536000 seconds (1 year) to ensure all connections are made over HTTPS.",
        evidence: "HTTP security header scan shows no Strict-Transport-Security header present in responses.",
      },
      {
        id: 3,
        severity: "info",
        confidence: "high",
        title: "Content Security Policy Weak",
        description: "The Content Security Policy header is present but has overly permissive directives that could be tightened.",
        remediation: "Review and tighten CSP directives to remove unnecessary 'unsafe-inline' and 'unsafe-eval' keywords, restricting JavaScript execution to trusted sources only.",
        evidence: "Security header scan shows CSP policy is present but could be tightened: default-src 'self'; script-src 'self' 'unsafe-inline'",
      },
    ],
  };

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
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/request-access">Request Access</Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Sample Security Report</h1>
            <p className="text-muted-foreground text-lg">
              Demonstration data — fictional domain and findings. This shows the format and quality of VERATIS assessment reports.
            </p>
          </div>

          {/* Header */}
          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold text-foreground">Assessment Summary</h2>
                <p className="text-muted-foreground text-sm mt-1">
                  <span className="font-medium">Domain:</span> example-store.com (fictional)
                </p>
                <p className="text-muted-foreground text-sm">
                  <span className="font-medium">Assessment Date:</span> {sampleData.assessmentDate}
                </p>
              </div>
              <div className="text-right">
                <div className="bg-background p-4 rounded-lg border border-border inline-block">
                  <div className="text-xs text-muted-foreground mb-1">Overall Score</div>
                  <div className="text-3xl font-bold text-emerald-400">{sampleData.overallScore} / 100</div>
                </div>
                <div className="mt-2 inline-block">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-500/20 text-emerald-600 border border-emerald-500/30">
                    Grade: {sampleData.grade}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">Security Categories</h2>
            <div className="space-y-3">
              {sampleData.categories.map((cat) => (
                <div key={cat.name} className="flex justify-between items-center bg-background p-3 rounded border border-border">
                  <div>
                    <span className="font-medium text-foreground">{cat.name}</span>
                    <div className="text-xs text-muted-foreground">
                      {cat.passed ? 'Passed' : 'Review Required'}
                    </div>
                  </div>
                  <span className="text-lg font-bold">{cat.score}/100</span>
                </div>
              ))}
            </div>
          </div>

          {/* Findings */}
          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">Findings</h2>
            <div className="space-y-4">
              {sampleData.findings.map((finding) => (
                <div key={finding.id} className="bg-background p-4 rounded-lg border border-border">
                  <div className="flex items-start gap-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                      finding.severity === 'critical' ? 'bg-red-500/20 text-red-600 border-red-500/30' :
                      finding.severity === 'high' ? 'bg-orange-500/20 text-orange-600 border-orange-500/30' :
                      finding.severity === 'medium' ? 'bg-amber-500/20 text-amber-600 border-amber-500/30' :
                      'bg-blue-500/20 text-blue-600 border-blue-500/30'
                    }`}>
                      {finding.severity.charAt(0).toUpperCase()}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground text-sm">{finding.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{finding.description}</p>
                      <div className="mt-2">
                        <h4 className="text-xs font-medium text-muted-foreground mb-1">Remediation:</h4>
                        <p className="text-xs text-muted-foreground">{finding.remediation}</p>
                      </div>
                      <div className="mt-2">
                        <h4 className="text-xs font-medium text-muted-foreground mb-1">Evidence:</h4>
                        <p className="text-xs text-muted-foreground"><span className="font-mono bg-accent/5 px-1 rounded">{finding.evidence}</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Certificate Preview */}
          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">Sample Verification Badge</h2>
            <div className="bg-background p-6 rounded-lg border border-border text-center">
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 inline-block">
                <div className="text-xs text-emerald-600 font-bold mb-2">VERATIS Verified Security Badge</div>
                <div className="border-2 border-emerald-500 rounded-full w-16 h-16 flex items-center justify-center mb-2">
                  <span className="text-2xl font-bold text-emerald-500">V</span>
                </div>
                <div className="text-lg font-bold text-foreground mb-1">example-store.com</div>
                <div className="text-sm text-muted-foreground mb-3">VERATIS Verified • Grade: B</div>
                <Link
                  href="/sample-certificate"
                  className="inline-block bg-emerald-500 text-emerald-50 px-4 py-2 rounded text-sm font-medium hover:bg-emerald-400 transition-colors"
                >
                  View Full Certificate
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary hover:underline">
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-border px-4 md:px-6 flex flex-col sm:flex-row items-center bg-background">
        <p className="text-xs text-muted-foreground">
          © 2026 VERATIS. All rights reserved.
        </p>
        <Link href="/privacy#preferences" className="text-xs hover:underline hover:text-primary">
          Privacy Preferences
        </Link>
      </footer>
    </div>
  );
}