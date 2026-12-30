import { Suspense } from 'react';
import CredentialRetrievalClient from './CredentialRetrievalClient';

export default function CredentialRetrievalPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-accent/5 border border-border p-8 rounded-lg text-center space-y-6">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto"></div>
          <h2 className="text-xl font-bold">Retrieving Credentials</h2>
          <p className="text-muted-foreground">Please wait while we verify your secure link...</p>
        </div>
      </div>
    }>
      <CredentialRetrievalClient />
    </Suspense>
  );
}