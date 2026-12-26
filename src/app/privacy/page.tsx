import Link from 'next/link';

export const metadata = {
  title: "Privacy Policy | VERATIS",
  description: "Privacy Policy for VERATIS security monitoring platform.",
};

export default function PrivacyPage() {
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
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Privacy Policy</h1>
            <p className="text-muted-foreground text-sm mt-2">Last updated: December 2026. <strong>This is a draft document requiring legal review.</strong></p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">1. Information Collected</h2>
            <p className="text-muted-foreground text-sm">
              We collect information that you provide directly, including full name, business email, company name, and website information for access requests. We also collect automated security assessment data regarding the infrastructure and applications you designate for monitoring.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">2. Purpose of Data Collection</h2>
            <p className="text-muted-foreground text-sm">
              We use the collected information to:
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>Evaluate access requests to our platform.</li>
                <li>Conduct automated security assessments on your designated assets.</li>
                <li>Provide security remediation guidance.</li>
                <li>Communicate security posture updates.</li>
                <li>Maintain our records and support customer service.</li>
              </ul>
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">3. Data Storage and Protection</h2>
            <p className="text-muted-foreground text-sm">
              Security data is stored using secure cloud storage and databases with industry-standard encryption measures. Access is restricted to authorized VERATIS personnel and systems.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">4. Third-Party Service Providers</h2>
            <p className="text-muted-foreground text-sm">
              We leverage trusted cloud providers (like Supabase and Vercel) for platform hosting and data services. These providers operate under their own privacy policies. We do not sell your personal data to advertisers.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">5. Data Retention</h2>
            <p className="text-muted-foreground text-sm">
              Customer data is retained for as long as your subscription is active or as necessary to provide security monitoring and verification services. You may request deletion of your account and data at any time.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">6. Customer Privacy Rights</h2>
            <p className="text-muted-foreground text-sm">
              Depending on your location, you may have rights under applicable privacy laws (such as GDPR or CCPA) to access, correct, delete, or port your data. Please contact us at the address provided below.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">7. Contact Information</h2>
            <p className="text-muted-foreground text-sm">
              For any questions regarding your data or this policy, please contact support@veratis.tech.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">8. Analytics and Privacy Preferences</h2>
            <p className="text-muted-foreground text-sm">
              We use optional analytics to understand how visitors use VERATIS and improve our website.
              You can manage your analytics preferences at any time using the privacy preferences link
              in the footer of any page, or by clicking "Change my choices" in the consent banner.
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              <strong>Analytics Data We Collect:</strong> Page views, button clicks, and form submissions.
              We do not collect personal information, email addresses, or sensitive data through analytics.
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