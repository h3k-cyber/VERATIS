'use client';

import { useState, useEffect } from 'react';

export function AnalyticsBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('analytics_consent');
    if (consent === null) setShowBanner(true);
  }, []);

  const handleConsent = (accepted: boolean) => {
    localStorage.setItem('analytics_consent', accepted ? 'true' : 'false');
    if (!accepted) localStorage.removeItem('visitor_id');
    setShowBanner(false);
    if (accepted) window.location.reload();
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0B0F19] text-[#F1F5F9] border-t border-white/10 p-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-300">
          We use lightweight, privacy-first analytics to understand traffic and improve our services. No personal information or tracking cookies are used.
        </p>
        <div className="flex items-center gap-3">
          <button onClick={() => handleConsent(true)} className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded hover:bg-primary/95 transition-colors">Accept</button>
          <button onClick={() => handleConsent(false)} className="bg-white/10 text-white text-sm font-medium px-4 py-2 rounded hover:bg-white/20 transition-colors">Reject</button>
        </div>
      </div>
    </div>
  );
}
