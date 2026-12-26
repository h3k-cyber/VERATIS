'use client';

import { useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';

const CONSENT_KEY = 'veratis_analytics_consent';

// Check if analytics is enabled (consent given)
export function isAnalyticsEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(CONSENT_KEY) === 'accepted';
}

// Track a custom event
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  if (!isAnalyticsEnabled()) return;
  if (!(window as any).dataLayer) return;

  (window as any).dataLayer.push({
    event: name,
    ...params
  });
}

// Hook for automatic page view tracking on permitted routes
export function usePageTracking(permittedRoutes: string[]) {
  const pathname = usePathname();

  useEffect(() => {
    // Only track if on permitted route and analytics is enabled
    if (!isAnalyticsEnabled()) return;

    const isPermitted = permittedRoutes.some(route => {
      if (route === '/') {
        return pathname === '/';
      }
      return pathname === route || pathname.startsWith(route + '/');
    });

    if (!isPermitted) return;

    trackEvent('page_view', {
      page_location: window.location.href,
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname, permittedRoutes]);
}

// Hook for button click tracking
export function useTrackClick(eventName: string, onClick?: () => void) {
  const handleClick = useCallback((e: React.MouseEvent) => {
    if (!isAnalyticsEnabled()) {
      if (onClick) onClick();
      return;
    }

    trackEvent(eventName);
    if (onClick) onClick();
  }, [onClick]);

  return handleClick;
}