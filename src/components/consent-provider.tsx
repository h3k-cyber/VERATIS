'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const CONSENT_KEY = 'veratis_analytics_consent';

type ConsentState = 'accepted' | 'rejected' | null;

interface ConsentContextType {
  consent: ConsentState;
  grantConsent: () => void;
  rejectConsent: () => void;
  resetConsent: () => void;
  isAnalyticsEnabled: () => boolean;
}

const ConsentContext = createContext<ConsentContextType | null>(null);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Initialize consent from localStorage
    const storedConsent = localStorage.getItem(CONSENT_KEY) as ConsentState;
    setConsent(storedConsent);
    setInitialized(true);
  }, []);

  const grantConsent = useCallback(() => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setConsent('accepted');
  }, []);

  const rejectConsent = useCallback(() => {
    localStorage.setItem(CONSENT_KEY, 'rejected');
    setConsent('rejected');
  }, []);

  const resetConsent = useCallback(() => {
    localStorage.removeItem(CONSENT_KEY);
    setConsent(null);
  }, []);

  const isAnalyticsEnabled = useCallback(() => consent === 'accepted', [consent]);

  // Only render when initialized to prevent hydration mismatch
  if (!initialized) {
    return null;
  }

  const value = {
    consent,
    grantConsent,
    rejectConsent,
    resetConsent,
    isAnalyticsEnabled,
  };

  return (
    <ConsentContext.Provider value={value}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return context;
}