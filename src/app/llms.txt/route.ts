export async function GET() {
  const llmsTxt = `name: VERATIS
description: VERATIS provides continuous security monitoring and verification for small businesses.

what-we-do:
  VERATIS offers automated weekly external security assessments, plain-English remediation guidance, and verifiable security badges for growing businesses.

who-we-serve:
  Small businesses, e-commerce sites, SaaS companies, and other organizations that need evidence-backed security monitoring without expensive enterprise security teams.

how-it-works:
  1. Request access to VERATIS platform
  2. VERATIS conducts external security assessments of your public-facing infrastructure
  3. Weekly assessments identify security issues and calculate grades
  4. Customers receive remediation guidance
  5. Eligible websites receive VERATIS Verified badges

assessment-scope:
  - Encryption & Transport Security (SSL/TLS, HTTPS, security headers)
  - Email Spoofing & Phishing Protection (SPF, DKIM, DMARC)
  - Exposed Assets & Misconfigurations
  - Browser & Application Hardening (CSP, HSTS, X-Frame-Options)

security-grading:
  - Grades: A/A+, B, C or Lower
  - Grade reflects security posture assessment results
  - Verification badge eligibility based on grade and findings

verification-badge:
  - VERATIS Verified badge can be displayed on customer websites
  - Visitors verify badges by clicking them or visiting verification pages
  - Badges expire annually and are automatically revoked if security declines

technical-notes:
  - Assessments are external only - no internal access required
  - No credit card required to request access
  - Assessments use METIS (assessment engine) and CORTEX (learning system)

contact:
  - Website: https://veratis-tech.vercel.app
  - Email: support@veratis.tech
  - Security: security@veratis.tech
`;

  return new Response(llmsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}