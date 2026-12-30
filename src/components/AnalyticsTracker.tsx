'use client';

import { useEffect, useState } from 'react';

function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function getDeviceType(): 'desktop' | 'mobile' | 'tablet' | 'unknown' {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent;
  if (/mobile/i.test(ua)) return 'mobile';
  if (/tablet/i.test(ua)) return 'tablet';
  return 'desktop';
}

function getTrafficSource(): 'direct' | 'search' | 'social' | 'referral' | 'unknown' {
  if (typeof document === 'undefined') return 'unknown';
  const referrer = document.referrer;
  if (!referrer) return 'direct';
  const domain = new URL(referrer).hostname;
  if (domain.includes('google.com') || domain.includes('bing.com')) return 'search';
  if (domain.includes('facebook.com') || domain.includes('twitter.com') || domain.includes('linkedin.com')) return 'social';
  return 'referral';
}

export function AnalyticsTracker() {
  const [consented, setConsented] = useState<boolean>(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('analytics_consent') === 'true';
    setConsented(hasConsented);
    if (hasConsented) trackEvent();
  }, []);

  async function trackEvent() {
    const event_id = uuidv4();
    const visitor_id = localStorage.getItem('visitor_id') || uuidv4();
    if (!localStorage.getItem('visitor_id')) localStorage.setItem('visitor_id', visitor_id);

    const payload = {
      event_id, visitor_id, page_path: window.location.pathname,
      device_type: getDeviceType(), traffic_source: getTrafficSource(),
      referrer_domain: document.referrer ? new URL(document.referrer).hostname : null,
    };

    try {
      await fetch('/api/analytics/track', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    } catch { /* fail silently */ }
  }

  return null;
}
