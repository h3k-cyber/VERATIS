'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';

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
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0e1a] text-white flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <h1 className="text-3xl font-bold text-emerald-500">Request Received</h1>
          <p className="text-gray-400">
            Thank you for your interest in VERATIS. Our team will review your application and contact you via email once approved.
          </p>
          <Link href="/" className="inline-block text-emerald-400 hover:underline">
            Back to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white flex flex-col items-center py-12 px-4">
      <div className="max-w-xl w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="text-2xl font-bold tracking-tighter uppercase inline-block mb-4">Veratis</Link>
          <h1 className="text-3xl font-bold">Request Access</h1>
          <p className="text-gray-400 mt-2">Apply for a secure account on our platform.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 p-8 rounded-lg border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="full_name" className="text-sm font-medium text-gray-300">Full Name</label>
              <input
                id="full_name"
                name="full_name"
                required
                className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-300">Business Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="company_name" className="text-sm font-medium text-gray-300">Company Name</label>
              <input
                id="company_name"
                name="company_name"
                className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="website_url" className="text-sm font-medium text-gray-300">Website URL</label>
              <input
                id="website_url"
                name="website_url"
                placeholder="https://..."
                className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="business_type" className="text-sm font-medium text-gray-300">Business Type</label>
            <select
              id="business_type"
              name="business_type"
              className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="ecommerce">E-commerce</option>
              <option value="saas">SaaS</option>
              <option value="agency">Agency</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-gray-300">Additional Information (Optional)</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full bg-[#0a0e1a] border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
            ></textarea>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 text-[#0a0e1a] font-bold py-3 rounded hover:bg-emerald-400 transition-colors disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
}
