import Link from 'next/link';

export const metadata = {
  title: "Badge Usage Policy | VERATIS",
  description: "Policy governing proper use of VERATIS verification badges.",
};

export default function BadgeUsagePolicyPage() {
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
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Badge Usage Policy</h1>
            <p className="text-muted-foreground text-sm mt-2">Last updated: December 2026. <strong>This is a draft document requiring legal review.</strong></p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">1. Proper Display Standards</h2>
            <p className="text-muted-foreground text-sm">
              Verification badges may only be displayed on the verified customer's official website. Badges must link to the corresponding VERATIS verification record. Badges must not be altered, recolored, or modified in any way that changes their meaning or appearance. The domain displayed in the badge must match the website where it appears.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">2. Prohibited Uses</h2>
            <p className="text-muted-foreground text-sm">
              The following uses are prohibited:
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>Displaying badges on sites that have not undergone VERATIS verification.</li>
                <li>Modifying badge appearance to imply a certification level that was not granted.</li>
                <li>Using badges to endorse products, services, or business practices beyond the verified security posture.</li>
                <li>Using badges in marketing materials that suggest guaranteed protection against cyberattacks.</li>
                <li>Placing badges on websites other than the verified domain.</li>
              </ul>
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">3. Attribution Requirements</h2>
            <p className="text-muted-foreground text-sm">
              Badges must clearly display that they are issued by VERATIS. The assessment date must be visible. Removal of attribution, or modification to suggest independent verification, constitutes a violation of this policy. Verification status must reflect the current assessment results.
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">4. Policy Violations</h2>
            <p className="text-muted-foreground text-sm">
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>Violation of this policy may result in badge revocation.</li>
                <li>Misrepresentation of verification status may result in account termination.</li>
                <li>We reserve the right to request immediate removal of non-compliant badge displays.</li>
              </ul>
            </p>
          </div>

          <div className="bg-accent/5 border border-border p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-foreground">5. Badge Authenticity</h2>
            <p className="text-muted-foreground text-sm">
              Static badge images can be copied. Authenticity is verified through the official VERATIS verification system. Visitors should verify badges by clicking them or visiting veratis-tech.vercel.app/verify/[code]. The verification page confirms the domain matches the website being visited.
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