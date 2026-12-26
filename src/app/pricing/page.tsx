'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Analytics } from '../../components/analytics-initializer';

export default function PricingPage() {
  // Track page view
  useEffect(() => {
    if (Analytics.isEnabled()) {
      Analytics.pageView('/pricing');
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link href="/" className="flex items-center justify-center font-bold text-xl tracking-tighter uppercase text-primary">
          Veratis
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/technology">
            Technology
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/methodology">
            Methodology
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/request-access">
            Request Access
          </Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-16 max-w-5xl flex flex-col items-center">
        <h1 className="text-4xl font-bold tracking-tighter text-center mb-4">Simple, Transparent Pricing</h1>
        <p className="text-muted-foreground text-center max-w-xl mb-12">
          Professional security verification and continuous monitoring for growing businesses.
        </p>

        <div className="max-w-md w-full">
          <div className="bg-accent/5 border border-border p-8 rounded-xl relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 bg-emerald-500 text-emerald-50 text-xs font-bold px-3 py-1 rounded-bl">
              POPULAR
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Standard Plan</h3>
              <p className="text-muted-foreground text-sm mt-1">For small e-commerce and SaaS companies.</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-bold text-emerald-400">₹1,000</span>
              <span className="text-muted-foreground ml-2">/ month</span>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center">✓ Weekly security assessments</li>
              <li className="flex items-center">✓ Transparent scoring & grade</li>
              <li className="flex items-center">Eligibility for a publicly verifiable VERATIS security badge.</li>
              <p className="text-xs text-muted-foreground">
                Verification badges are awarded only when the assessed website meets VERATIS's defined security requirements. Subscription payment does not guarantee verification.
              </p>
              <li className="flex items-center">✓ Clear remediation guidance</li>
              <li className="flex items-center">✓ Dedicated support</li>
            </ul>
            <Link
              href="/request-access"
              className="block text-center bg-emerald-500 text-emerald-50 font-bold py-3 rounded hover:bg-emerald-400 transition-colors"
              onClick={() => {
                if (Analytics.isEnabled()) {
                  Analytics.track('pricing_view');
                }
              }}
            >
              Request Access
            </Link>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              No credit card required.
            </p>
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