'use client';

import React from 'react';
import Link from 'next/link';

export default function ProductShowcase() {
  return (
    <section className="w-full py-20 md:py-32 bg-navy">
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16 reveal reveal-up">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            See VERATIS in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore your security insights and discover how your customers can verify your security credentials.
          </p>
        </div>

        {/* Two Balanced Showcase Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Sample Security Report Preview Card */}
          <Link href="/sample-report" className="block group h-full">
            <div className="h-full bg-surface-elevated rounded-3xl p-8 border border-border group-hover:border-primary/50 transition-all hover-lift reveal reveal-left stagger-1 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl -z-0 pointer-events-none"></div>

              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border pb-6 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold text-xl">
                      📊
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block">Demonstration Data</span>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">Sample Security Report</h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-background border border-border text-xs font-mono text-muted-foreground">
                    example-store.com
                  </span>
                </div>

                {/* Miniature Visualization */}
                <div className="bg-background/50 rounded-2xl p-6 border border-border/60 mb-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block">Overall Assessment Score</span>
                      <div className="text-2xl font-black text-emerald">87 <span className="text-xs font-normal text-muted-foreground">/ 100</span></div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block">Grade</span>
                      <span className="text-xl font-black text-emerald">B (Eligible)</span>
                    </div>
                  </div>

                  {/* Findings Summary */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border/50 text-center">
                    <div className="bg-surface-elevated p-2 rounded-xl border border-border">
                      <span className="text-[9px] font-bold text-amber-500 uppercase block">1 Medium</span>
                      <span className="text-[10px] text-muted-foreground">DMARC Policy</span>
                    </div>
                    <div className="bg-surface-elevated p-2 rounded-xl border border-border">
                      <span className="text-[9px] font-bold text-blue-500 uppercase block">1 Low</span>
                      <span className="text-[10px] text-muted-foreground">HSTS Header</span>
                    </div>
                    <div className="bg-surface-elevated p-2 rounded-xl border border-border">
                      <span className="text-[9px] font-bold text-muted-foreground uppercase block">1 Info</span>
                      <span className="text-[10px] text-muted-foreground">Tighten CSP</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Includes full category breakdowns, verifiable evidence logs, actionable plain-English remediation guidance, and continuous weekly tracking.
                </p>
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium">Interactive Demonstration Report</span>
                <span className="text-primary font-bold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Sample Report →
                </span>
              </div>
            </div>
          </Link>

          {/* Sample Verification Certificate Preview Card */}
          <Link href="/sample-certificate" className="block group h-full">
            <div className="h-full bg-surface-elevated rounded-3xl p-8 border border-border group-hover:border-primary/50 transition-all hover-lift reveal reveal-right stagger-1 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-emerald/10 to-transparent rounded-full blur-2xl -z-0 pointer-events-none"></div>

              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border pb-6 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald/10 border border-emerald/30 flex items-center justify-center text-emerald font-bold text-xl">
                      🛡️
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block">Official Record</span>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">Verified Certificate</h3>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-emerald/10 border border-emerald/30 text-emerald text-xs font-black uppercase tracking-wider">
                    Verified Active
                  </div>
                </div>

                {/* Miniature Visualization */}
                <div className="bg-background/50 rounded-2xl p-6 border border-border/60 mb-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block">Organization</span>
                      <div className="text-base font-bold text-foreground">Acme E-Commerce Ltd.</div>
                    </div>
                    <div className="text-right font-mono text-xs text-emerald font-bold">
                      VERATIS-SEC-X7K9
                    </div>
                  </div>

                  {/* Security Controls Validated */}
                  <div className="pt-3 border-t border-border/50 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block">Controls Validated Weekly</span>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="w-2 h-2 rounded-full bg-emerald"></span>
                      <span>Encryption, Transport &amp; Headers</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  See how VERATIS verification badges appear in practice on customer websites and how visitors authenticate domain ownership instantly.
                </p>
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium">Public Verification Presentation</span>
                <span className="text-primary font-bold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Sample Certificate →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
