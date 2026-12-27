import Link from 'next/link';

export const metadata = {
  title: "Sample Verification Certificate | VERATIS",
  description: "View a sample VERATIS verification certificate design with security grade and assessment information.",
};

export default function SampleCertificatePage() {
  // Sample certificate data (fictional)
  const certificateData = {
    domain: "example.com",
    orgName: "Acme E-Commerce Ltd.",
    status: "verified",
    score: 87,
    grade: "B",
    issuedAt: "December 1, 2026",
    expiresAt: "December 1, 2027",
    lastAssessment: "December 20, 2026",
    reassessmentFrequency: "Weekly",
    verificationCode: "VERATIS-SEC-X7K9-P2Q4",
    categories: [
      "Encryption & Transport Security",
      "Exposed Assets & Misconfigurations",
      "Browser & Application Hardening"
    ],
  };

  // Status colors - cobalt blue for verified in light mode, silver in dark mode
  const statusStyles = {
    verified: "bg-primary/10 border-primary/30 text-primary",
    pending: "bg-warning/10 border-warning/30 text-warning",
    expired: "bg-muted border-border text-muted-foreground",
    revoked: "bg-error/10 border-error/30 text-error",
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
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

      {/* Certificate */}
      <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">VERATIS Verified Security Certificate</h1>
            <p className="text-muted-foreground text-lg">
              Demonstration certificate — fictional data showing the official VERATIS verification presentation.
            </p>
          </div>

          {/* Premium Certificate Card */}
          <div className="bg-surface-elevated border border-border rounded-3xl overflow-hidden shadow-xl max-w-2xl mx-auto">
            {/* Header - Minimal Branding */}
            <div className="border-b border-border/50 p-6 md:p-8 pt-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                    V
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground font-medium">Verified by</div>
                    <div className="text-xl font-bold text-foreground">VERATIS</div>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Digital Security for Everyone</div>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 lg:p-12">
              {/* Main Statement - Domain is Most Prominent */}
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
                  {certificateData.domain}
                </h2>
                <div className="text-center mb-8">
                  <p className="text-xl font-semibold text-primary mb-2">
                    Verified by VERATIS
                  </p>
                  <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
                    This certificate confirms that the above domain met VERATIS's predefined external security assessment requirements at the time of verification.
                  </p>
                </div>

                {/* Status Badge */}
                <div className={`inline-block px-4 py-1.5 rounded-full ${statusStyles.verified} border`}>
                  <span className="text-xs font-bold uppercase tracking-wider">VERIFIED ACTIVE</span>
                </div>
              </div>

              {/* Certificate Information */}
              <div className="border-t border-border/50 pt-8 mb-10">
                <div className="grid gap-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Organization</span>
                      <span className="text-foreground font-medium">{certificateData.orgName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Verification Code</span>
                      <span className="font-mono text-primary font-bold">{certificateData.verificationCode}</span>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Security Grade</span>
                      <div className="text-3xl font-bold text-primary">{certificateData.grade}</div>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Overall Score</span>
                      <div className="text-2xl font-bold text-foreground">{certificateData.score} / 100</div>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Expires</span>
                      <span className="text-foreground font-medium">{certificateData.expiresAt}</span>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Issued On</span>
                      <span className="text-foreground font-medium">{certificateData.issuedAt}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Last Assessment</span>
                      <span className="text-foreground font-medium">{certificateData.lastAssessment}</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-3">Reassessment Frequency</span>
                    <span className="text-primary font-medium">{certificateData.reassessmentFrequency}</span>
                  </div>
                </div>
              </div>

              {/* Security Assessment Summary */}
              <div className="mb-10">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">Security Checks Passed</h3>
                <div className="space-y-3">
                  {certificateData.categories.map((cat, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-background/30 rounded-xl border border-border/30">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                      <span className="text-sm text-foreground">{cat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Disclaimer */}
              <div className="border-t border-border pt-6">
                <div className="text-xs text-muted-foreground/70 text-center space-y-2 max-w-2xl mx-auto">
                  <p>
                    <span className="block mb-2 font-bold">Important:</span>
                  </p>
                  <p className="leading-relaxed">
                    VERATIS verification indicates that the assessed domain met predefined security assessment requirements at the time of evaluation.
                    It does not guarantee immunity from cyber threats, vulnerabilities, data breaches, or future security incidents.
                  </p>
                  <p className="text-muted-foreground/50">
                    This certificate expires on {certificateData.expiresAt} and will be automatically suspended if security standards decline.
                  </p>
                </div>
              </div>

              {/* Certificate Footer */}
              <div className="flex justify-between items-center pt-6 mt-6 border-t border-border/30">
                <div className="flex items-center gap-2">
                  <div className="text-xs text-muted-foreground font-medium">
                    Verified by VERATIS • {new Date().getFullYear()}
                  </div>
                </div>
                <Link
                  href="/methodology"
                  className="text-sm text-primary hover:underline underline-offset-4"
                >
                  Learn about our methodology →
                </Link>
              </div>
            </div>
          </div>

          {/* Badge Verification Note */}
          <div className="bg-background/30 border border-border rounded-xl p-6">
            <h3 className="text-lg font-bold mb-3 text-foreground">About VERATIS Badges</h3>
            <p className="text-muted-foreground text-sm mb-3">
              VERATIS verification badges can be displayed on your website to demonstrate your security posture to customers.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                <span>Badges are tied to specific domains — visitors can verify the domain matches the website they're visiting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                <span>Clicking a badge opens the official verification page where authenticity can be confirmed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                <span>Verification status is updated automatically based on ongoing assessments</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                <span>Static badge images can be copied, but verification confirms domain ownership</span>
              </li>
            </ul>
          </div>

          <div className="text-center pt-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary hover:underline">
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-border px-4 md:px-6 flex flex-col sm:flex-row items-center">
        <p className="text-xs text-muted-foreground">
          © 2026 VERATIS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}