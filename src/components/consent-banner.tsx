'use client';

import { useState, useEffect } from 'react';
import { Analytics } from './analytics-initializer';

const CONSENT_KEY = 'veratis_analytics_consent';

export function ConsentBanner() {
  const [consent, setConsent] = useState<'accepted' | 'rejected' | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check for existing consent
    const storedConsent = localStorage.getItem(CONSENT_KEY) as 'accepted' | 'rejected' | null;
    if (storedConsent) {
      setConsent(storedConsent);

      // Update consent state in gtag
      if (storedConsent === 'accepted') {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('consent', 'update', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
          });
        }
      }
    } else {
      setIsVisible(true);
    }
  }, []);

  const handleConsent = (value: 'accepted' | 'rejected') => {
    if (value === 'accepted') {
      Analytics.grantConsent();

      // Push page_view if on permitted route
      Analytics.pageView();
    } else {
      Analytics.rejectConsent();
    }

    setConsent(value);
    setIsVisible(false);
  };

  const handleReset = () => {
    localStorage.removeItem(CONSENT_KEY);
    setConsent(null);
    setIsVisible(true);
  };

  if (!isVisible && consent) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            We use optional analytics to understand how visitors use VERATIS and improve the website.
            You can accept or decline analytics without affecting access to our services.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => handleConsent('accepted')}
              className="px-4 py-2 text-sm font-medium rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Accept analytics"
            >
              Accept Analytics
            </button>
            <button
              onClick={() => handleConsent('rejected')}
              className="px-4 py-2 text-sm font-medium rounded border border-input bg-background hover:bg-accent/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Reject analytics"
            >
              Reject Analytics
            </button>
          </div>
        </div>
        {consent === 'rejected' && (
          <div className="mt-3 pt-3 border-t border-border">
            <button
              onClick={handleReset}
              className="text-xs text-muted-foreground hover:text-primary hover:underline transition-colors"
            >
              Change my choices
            </button>
          </div>
        )}
      </div>
    </div>
  );
}