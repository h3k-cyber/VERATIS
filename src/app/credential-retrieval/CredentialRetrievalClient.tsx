'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function CredentialRetrievalClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [state, setState] = useState<'loading' | 'success' | 'error' | 'consumed'>('loading');
  const [credentials, setCredentials] = useState<{ email: string; fullName: string; temporaryPassword: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!token) {
      setState('error');
      setErrorMessage('No credential token provided');
      return;
    }

    async function retrieveCredentials() {
      try {
        const response = await fetch(`/api/credential-retrieval?token=${token}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to retrieve credentials');
        }

        if (data.success && data.temporaryPassword) {
          setCredentials({
            email: data.email,
            fullName: data.fullName,
            temporaryPassword: data.temporaryPassword,
          });
          setState('success');
        } else if (data.consumed) {
          setState('consumed');
        } else {
          setState('error');
          setErrorMessage(data.error || 'Invalid or expired link');
        }
      } catch (err) {
        setState('error');
        setErrorMessage(err instanceof Error ? err.message : 'Failed to retrieve credentials');
      }
    }

    retrieveCredentials();
  }, [token]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (state === 'loading') {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-accent/5 border border-border p-8 rounded-lg text-center space-y-6">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto"></div>
          <h2 className="text-xl font-bold">Retrieving Credentials</h2>
          <p className="text-muted-foreground">Please wait while we verify your secure link...</p>
        </div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-accent/5 border border-destructive/20 p-8 rounded-lg text-center space-y-6">
          <div className="text-destructive text-6xl">⚠️</div>
          <h2 className="text-xl font-bold">Unable to Retrieve Credentials</h2>
          <p className="text-muted-foreground">{errorMessage}</p>
          <Link href="/login" className="inline-block text-primary hover:underline">
            Return to Login
          </Link>
        </div>
      </div>
    );
  }

  if (state === 'consumed') {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-accent/5 border border-amber-500/20 p-8 rounded-lg text-center space-y-6">
          <div className="text-amber-500 text-6xl">🔒</div>
          <h2 className="text-xl font-bold">Link Already Used</h2>
          <p className="text-muted-foreground">This credential link has already been used. For security, each link can only be used once.</p>
          <Link href="/login" className="inline-block text-primary hover:underline">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (!credentials) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="text-2xl font-bold tracking-tighter uppercase inline-block mb-4 text-primary">Veratis</Link>
          <h1 className="text-3xl font-bold">Credentials Retrieved</h1>
          <p className="text-muted-foreground mt-2">Your temporary password is displayed below. Please copy it and change it immediately after login.</p>
        </div>

        <div className="bg-accent/5 border border-border p-6 rounded-lg space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <p className="text-foreground font-mono">{credentials.email}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Name</label>
            <p className="text-foreground">{credentials.fullName}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Temporary Password</label>
            <div className="flex gap-2">
              <input
                type="password"
                value={credentials.temporaryPassword}
                readOnly
                className="flex-1 bg-background border border-input rounded px-3 py-2 text-sm font-mono"
                id="temp-password"
              />
              <button
                onClick={() => copyToClipboard(credentials.temporaryPassword)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">Click to copy. Paste this password at login.</p>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-lg space-y-2">
          <h3 className="text-sm font-bold text-amber-500">⚠️ Important Security Steps</h3>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Copy the temporary password above</li>
            <li>Click "Login" below and sign in</li>
            <li>You will be required to change your password immediately</li>
            <li>Choose a strong, unique password you haven't used elsewhere</li>
          </ol>
        </div>

        <Link
          href="/login"
          className="w-full bg-primary text-primary-foreground font-medium py-3 px-4 rounded-md hover:bg-primary/90 transition-colors text-center block"
        >
          Login to VERATIS
        </Link>

        <p className="text-xs text-muted-foreground text-center">
          This link is now invalid and cannot be used again.
        </p>
      </div>
    </div>
  );
}

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  }
};