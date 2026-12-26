import Link from 'next/link';

interface Props {
  params: Promise<{ code: string }>;
}

export default async function PublicVerifyPage({ params }: Props) {
  const { code } = await params;

  // Mock verification resolution for presentation
  const isValid = code.startsWith("VERATIS-SEC-");
  const orgName = "Acme E-Commerce Ltd.";
  const domain = "acme-store.com";
  const score = 92;
  const grade = "A";
  const issuedAt = "2026-12-01";
  const expiresAt = "2027-12-01";

  if (!isValid) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-accent/5 border border-red-500/30 p-8 rounded-lg text-center space-y-4">
          <h1 className="text-2xl font-bold text-red-500">Invalid Verification Code</h1>
          <p className="text-muted-foreground text-sm">The verification code provided is invalid, expired, or has been revoked.</p>
          <Link href="/" className="inline-block text-emerald-400 text-sm hover:underline">
            Return to VERATIS Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full bg-accent/5 border border-emerald-500/30 p-8 rounded-lg space-y-6">
        <div className="flex justify-between items-start border-b border-border pb-6">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">Official Security Record</span>
            <h1 className="text-2xl font-bold text-foreground">{orgName}</h1>
            <p className="text-muted-foreground text-sm">{domain}</p>
          </div>
          <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1.5 rounded">
            VERIFIED ACTIVE
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background p-4 rounded border border-border">
            <span className="text-xs text-muted-foreground block">Overall Score</span>
            <span className="text-2xl font-bold text-emerald-400">{score} / 100</span>
          </div>
          <div className="bg-background p-4 rounded border border-border">
            <span className="text-xs text-muted-foreground block">Security Grade</span>
            <span className="text-2xl font-bold text-emerald-400">{grade}</span>
          </div>
        </div>

        <div className="space-y-3 text-sm border-t border-border pt-4 text-muted-foreground">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Verification Code:</span>
            <span className="font-mono text-xs">{code}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Issued Date:</span>
            <span>{issuedAt}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Expiration Date:</span>
            <span>{expiresAt}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Assessment Frequency:</span>
            <span>Continuous Weekly</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="text-center pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground/70 max-w-md mx-auto">
            <strong>Important:</strong> The VERATIS Verified badge confirms that the assessed domain met VERATIS's predefined security assessment criteria at the time of evaluation.
            It does not guarantee immunity from cyber threats, undiscovered vulnerabilities or future security incidents.
          </p>
        </div>
      </div>
    </div>
  );
}