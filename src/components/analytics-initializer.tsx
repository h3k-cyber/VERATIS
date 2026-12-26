'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

const CONSENT_KEY = 'veratis_analytics_consent';

// Public routes that should track analytics
export const PUBLIC_ROUTES = [
  '/',
  '/technology',
  '/methodology',
  '/pricing',
  '/sample-report',
  '/sample-certificate',
  '/request-access',
];

export function AnalyticsInitializer() {
  const [initialized, setInitialized] = useState(false);
  const hasInitializedRef = useRef(false);
  const consentRef = useRef<'accepted' | 'rejected' | null>(null);

  // Check if current route is permitted for analytics
  const isPermittedRoute = useCallback(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    return PUBLIC_ROUTES.some(route => {
      if (route === '/') {
        return path === '/';
      }
      return path === route || path.startsWith(route + '/');
    });
  }, []);

  // Set up Consent Mode v2 default state
  const setupConsentMode = useCallback(() => {
    if (typeof window === 'undefined') return;

    const consent = localStorage.getItem(CONSENT_KEY);
    consentRef.current = consent === 'accepted' || consent === 'rejected' ? consent : null;

    // Initialize Google Consent Mode with default denied state
    if (window.gtag) {
      window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }

    // Initialize dataLayer if not exists
    if (!window.dataLayer) {
      window.dataLayer = window.dataLayer || [];
    }

    // Push initial GTM event
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      'event': 'gtm.js'
    });

    // Handle consent states
    if (consent === 'accepted' && isPermittedRoute() && !hasInitializedRef.current) {
      // Update consent to granted
      if (window.gtag) {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }

      // Push veratis_analytics_ready event
      window.dataLayer.push({
        event: 'veratis_analytics_ready',
        consent_state: 'granted',
        route: window.location.pathname
      });

      // Load GTM
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P3F5NFNH';
      script.onload = () => {
        setInitialized(true);
        hasInitializedRef.current = true;
      };
      script.onerror = () => {
        console.error('GTM script failed to load');
      };

      const firstScript = document.getElementsByTagName('script')[0];
      if (firstScript.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      }
    } else if (consent === 'rejected') {
      // Update consent to denied
      if (window.gtag) {
        window.gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }

      // Push consent denied event
      window.dataLayer.push({
        event: 'veratis_analytics_ready',
        consent_state: 'denied',
        route: window.location.pathname
      });
    }
  }, [isPermittedRoute]);

  useEffect(() => {
    setupConsentMode();
  }, [setupConsentMode]);

  return null;
}

// Helper functions for event tracking
export const Analytics = {
  isEnabled: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(CONSENT_KEY) === 'accepted';
  },

  track: (eventName: string, params: Record<string, unknown> = {}): void => {
    if (typeof window === 'undefined') return;
    if (!Analytics.isEnabled()) return;
    if (!(window as any).dataLayer) return;

    (window as any).dataLayer.push({
      event: eventName,
      event_category: params.event_category,
      event_label: params.event_label,
      value: params.value,
      ...params
    });
  },

  pageView: (path?: string): void => {
    if (typeof window === 'undefined') return;
    if (!Analytics.isEnabled()) return;
    if (!(window as any).dataLayer) return;

    const currentPath = path || window.location.pathname;

    (window as any).dataLayer.push({
      event: 'page_view',
      page_location: window.location.href,
      page_path: currentPath,
      page_title: document.title,
    });
  },

  grantConsent: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CONSENT_KEY, 'accepted');

    const path = window.location.pathname;
    const isPermitted = PUBLIC_ROUTES.some(route => {
      if (route === '/') return path === '/';
      return path === route || path.startsWith(route + '/');
    });

    // Update consent in gtag
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }

    if (isPermitted && !(window as any).dataLayer) {
      (window as any).dataLayer = [];
    }
  },

  rejectConsent: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CONSENT_KEY, 'rejected');

    // Update consent in gtag
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }

    // Note: We do NOT clear dataLayer as this would disrupt GTM
    // GTM will continue to run but send no analytics data due to consent being denied
  },

  resetConsent: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(CONSENT_KEY);
    // Clear dataLayer for fresh start
    if ((window as any).dataLayer) {
      (window as any).dataLayer = [];
    }
  },

  getConsent: (): 'accepted' | 'rejected' | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(CONSENT_KEY) as 'accepted' | 'rejected' | null;
  },
};