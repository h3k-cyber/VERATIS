'use client';

import React from 'react';
import Link from 'next/link';

export default function HeroVisualization() {
  return (
    <div className="bg-surface-elevated rounded-3xl p-6 md:p-8 relative overflow-hidden border border-border shadow-2xl hover-lift">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl -z-0 pointer-events-none"></div>

      {/* Header of Card */}
      <div className="relative z-10 flex items-center justify-between border-b border-border pb-6 mb-6">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block mb-1">Demonstration Data</span>
          <span className="text-lg font-bold text-foreground font-mono">example.com</span>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary-rgb),0.4)] animate-pulse"></span>
          Verified Active
        </div>
      </div>

      {/* Score & Grade Display */}
      <div className="relative z-10 grid grid-cols-2 gap-4 mb-6">
        <div className="bg-background/50 p-4 rounded-2xl border border-border/60 backdrop-blur-sm">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Overall Score</span>
          <div className="text-3xl font-black text-primary">87 <span className="text-sm font-medium text-muted-foreground">/100</span></div>
        </div>
        <div className="bg-background/50 p-4 rounded-2xl border border-border/60 backdrop-blur-sm">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Security Grade</span>
          <div className="text-3xl font-black text-primary">B</div>
        </div>
      </div>

      {/* Assessment Categories */}
      <div className="relative z-10 space-y-4 mb-6">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block">Weekly Assessment Categories</span>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
              <span className="text-foreground/80">Encryption & Transport</span>
              <span className="text-primary">95%</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden border border-border/50">
              <div className="h-full bg-primary rounded-full w-[95%] transition-all duration-1000 ease-out delay-500"></div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
              <span className="text-foreground/80">Email Spoofing & Phishing</span>
              <span className="text-warning">78%</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden border border-border/50">
              <div className="h-full bg-warning rounded-full w-[78%] transition-all duration-1000 ease-out delay-700"></div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
              <span className="text-foreground/80">Exposed Assets & Configs</span>
              <span className="text-primary">92%</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden border border-border/50">
              <div className="h-full bg-primary rounded-full w-[92%] transition-all duration-1000 ease-out delay-900"></div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
              <span className="text-foreground/80">Browser Hardening</span>
              <span className="text-primary">91%</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden border border-border/50">
              <div className="h-full bg-primary rounded-full w-[91%] transition-all duration-1000 ease-out delay-1100"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Badge Preview footer */}
      <div className="relative z-10 pt-6 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black text-lg shadow-lg shadow-primary/20 border-2 border-white/20">V</div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-foreground">VERATIS Verified</div>
            <div className="text-[9px] text-muted-foreground font-medium uppercase tracking-tighter">Continuous Monitoring Active</div>
          </div>
        </div>
        <Link
          href="/sample-certificate"
          className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-foreground transition-colors px-3 py-1.5 rounded-lg border border-primary/20 hover:border-foreground/30 bg-primary/5"
        >
          View Certificate
        </Link>
      </div>
    </div>
  );
}