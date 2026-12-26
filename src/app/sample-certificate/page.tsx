'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Analytics } from '../../components/analytics-initializer';

export default function SampleCertificatePage() {
  // Track page view
  useEffect(() => {
    if (Analytics.isEnabled()) {
      Analytics.pageView('/sample-certificate');
    }
  }, []);

  // Sample certificate data (fictional)
  const certificateData = {
    domain: "example-store.com",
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-emerald-500/20 text-emerald-600 border-emerald-500/30';
      case 'pending': return 'bg-amber-500/20 text-amber-600 border-amber-500/30';
      case 'expired': return 'bg-orange-500/20 text-orange-600 border-orange-500/30';
      case 'revoked': return 'bg-red-500/20 text-red-600 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-600 border-gray-500/30';
    }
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

      <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">VERATIS Verified Security Certificate</h1>
            <p className="text-muted-foreground text-lg">
              Demonstration certificate — fictional data showing the official VERATIS verification presentation.
            </p>
          </div>

          {/* Certificate */}
          <div className="bg-[#0a0e1a] border border-border rounded-2xl overflow-hidden shadow-xl max-w-2xl mx-auto">
            {/* Header */}
            <div className="bg-emerald-500 p-6 text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl font-bold text-emerald-500">V</span>
              </div>
              <div className="text-white/90 text-xs mb-1">VERATIS</div>
              <div className="text-white/80 text-sm">Digital Security for Everyone</div>
            </div>

            <div className="p-6 md:p-8 lg:p-12">
              {/* Main Content */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Official Security Record</span>
                  <h1 className="text-2xl font-bold text-foreground mb-1">{certificateData.orgName}</h1>
                  <p className="text-emerald-400 text-lg font-medium">{certificateData.domain}</p>
                </div>
                <div className={`px-4 py-2 rounded-full border ${getStatusColor(certificateData.status)}`}>
                  <span className="text-sm font-bold uppercase tracking-wider">VERIFIED ACTIVE</span>
                </div>
              </div>

              {/* Security Scores */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-background p-4 rounded-lg border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Overall Score</div>
                  <div className="text-2xl font-bold text-emerald-400">{certificateData.score} / 100</div>
                </div>
                <div className="bg-background p-4 rounded-lg border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Security Grade</div>
                  <div className="text-2xl font-bold text-emerald-400">{certificateData.grade}</div>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="bg-background/5 border border-border rounded-lg p-4 md:p-6 mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Certificate Details</h3>
                <div className="grid gap-3 text-sm">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground">Verification Status:</span>
                      <span className="text-foreground font-medium ml-2">Verified</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Verification Code:</span>
                      <span className="text-emerald-400 font-mono ml-2 text-xs">{certificateData.verificationCode}</span>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground">Issued On:</span>
                      <span className="text-foreground ml-2">{certificateData.issuedAt}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Valid Until:</span>
                      <span className="text-foreground ml-2">{certificateData.expiresAt}</span>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground">Last Assessment:</span>
                      <span className="text-foreground ml-2">{certificateData.lastAssessment}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Reassessment:</span>
                      <span className="text-foreground ml-2">{certificateData.reassessmentFrequency}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Checks Passed */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Security Checks Passed</h3>
                <div className="bg-background p-4 rounded-lg border border-border">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-sm">Encryption & Transport Security</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-sm">Exposed Assets & Misconfigurations</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-sm">Browser & Application Hardening</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="border-t border-border pt-6">
                <div className="text-xs text-muted-foreground/70 text-center space-y-2">
                  <p>
                    <span className="block mb-2">⚠️ Important:</span>
                  </p>
                  <p className="mb-2">
                    The VERATIS Verified badge confirms that the assessed domain met VERATIS's predefined security assessment criteria at the time of evaluation.
                    It does not guarantee immunity from cyber threats, undiscovered vulnerabilities or future security incidents.
                  </p>
                  <p className="text-muted-foreground/60">
                    This certificate expires on {certificateData.expiresAt} and will be automatically suspended if security standards decline.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <Link
                  href="/methodology"
                  className="text-sm text-primary hover:underline underline-offset-4"
                >
                  Learn about our assessment methodology →
                </Link>
              </div>
            </div>
          </div>

          {/* Badge Verification Note */}
          <div className="bg-accent/5 border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 text-foreground">About VERATIS Badges</h3>
            <p className="text-muted-foreground text-sm mb-3">
              VERATIS verification badges can be displayed on your website to demonstrate your security posture to customers. Here's how verification works:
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

          {/* Disclaimer */}
          <div className="bg-accent/5 border border-border rounded-lg p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Disclaimer</h3>
            <p className="text-xs text-muted-foreground/70">
              <strong>Important:</strong> The VERATIS Verified badge confirms that the assessed domain met VERATIS's predefined security assessment criteria at the time of evaluation.
              It does not guarantee immunity from cyber threats, undiscovered vulnerabilities or future security incidents.
            </p>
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
      </footer>
    </div>
  );
}