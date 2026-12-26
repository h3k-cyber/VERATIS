'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';
import { Analytics } from '../../components/analytics-initializer';

function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}

export default function RequestAccessPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Track page view
  useEffect(() => {
    if (Analytics.isEnabled()) {
      Analytics.pageView('/request-access');
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const getString = (key: string): string | null => {
      const val = formData.get(key);
      if (typeof val === 'string') {
        return val.trim() || null;
      }
      return null;
    };
    const data = {
      full_name: formData.get('full_name') as string,
      email: formData.get('email') as string,
      company_name: getString('company_name'),
      website_url: getString('website_url'),
      business_type: formData.get('business_type') as string,
      message: getString('message'),
    };

    const supabase = createClient();
    const { error: submitError } = await supabase
      .from('access_requests')
      .insert([data]);

    if (submitError) {
      // Log error for debugging but show user-friendly message
      console.error('Access request submission error:', submitError.message);
      setError('Sorry, we couldn\'t submit your request. Please try again later.');
      setLoading(false);
    } else {
      setSubmitted(true);
      setLoading(false);
      // Track successful submission
      if (Analytics.isEnabled()) {
        Analytics.track('request_access_submitted', {
          page_path: '/request-access'
        });
      }
    }
  }

  const handleRequestAccessClick = () => {
    if (Analytics.isEnabled()) {
      Analytics.track('request_access_click', {
        cta_location: 'request-access-page-hero',
        page_path: window.location.pathname
      });
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-accent/5 border border-border p-8 rounded-lg text-center space-y-6">
          <h1 className="text-3xl font-bold text-emerald-400">Request Received</h1>
          <p className="text-muted-foreground">
            Thank you for your interest in VERATIS. Our team will review your application and contact you via email once approved.
          </p>
          <Link href="/" className="inline-block text-primary hover:underline">
            Back to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center py-12 px-4">
      <div className="max-w-xl w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="text-2xl font-bold tracking-tighter uppercase inline-block mb-4 text-primary">Veratis</Link>
          <h1 className="text-3xl font-bold">Request Access</h1>
          <p className="text-muted-foreground mt-2">Apply for a secure account on our platform. No credit card required.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-accent/5 p-8 rounded-lg border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="full_name" className="text-sm font-medium">Full Name</label>
              <input
                id="full_name"
                name="full_name"
                required
                className="w-full bg-background border border-input rounded px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Business Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-background border border-input rounded px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="company_name" className="text-sm font-medium">Company Name</label>
              <input
                id="company_name"
                name="company_name"
                className="w-full bg-background border border-input rounded px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="website_url" className="text-sm font-medium">Website URL</label>
              <input
                id="website_url"
                name="website_url"
                placeholder="https://..."
                className="w-full bg-background border border-input rounded px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="business_type" className="text-sm font-medium">Business Type</label>
            <select
              id="business_type"
              name="business_type"
              className="w-full bg-background border border-input rounded px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="ecommerce">E-commerce</option>
              <option value="saas">SaaS</option>
              <option value="agency">Agency</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">Additional Information (Optional)</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full bg-background border border-input rounded px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            ></textarea>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            onClick={handleRequestAccessClick}
            className="w-full bg-primary text-primary-foreground font-medium py-3 px-4 rounded-md hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>

          <p className="text-xs text-muted-foreground text-center">
            No credit card required.
          </p>
        </form>
      </div>
    </div>
  );
}