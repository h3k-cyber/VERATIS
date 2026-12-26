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
      <div className="max-w-2xl w-full bg-surface-elevated border border-border p-8 md:p-12 rounded-2xl shadow-2xl space-y-8 reveal reveal-up">
        {/* Header */}
        <div className="text-center pb-8 border-b border-border">
          <div className="bg-emerald rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl font-bold text-white">V</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Official Security Record</h1>
          <p className="text-muted-foreground mt-2">{orgName}</p>
          <p className="text-emerald font-bold tracking-tight">{domain}</p>
        </div>

        {/* Status */}
        <div className="flex justify-center">
          <div className="px-6 py-2 rounded-full bg-emerald/10 border border-emerald/30 text-emerald font-black uppercase tracking-widest text-xs">
            VERIFIED ACTIVE
          </div>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-background/40 p-6 rounded-xl border border-border text-center">
            <span className="text-[10px] font-black text-muted-foreground block uppercase tracking-widest mb-2">Score</span>
            <span className="text-3xl font-bold text-emerald">{score} / 100</span>
          </div>
          <div className="bg-background/40 p-6 rounded-xl border border-border text-center">
            <span className="text-[10px] font-black text-muted-foreground block uppercase tracking-widest mb-2">Grade</span>
            <span className="text-3xl font-bold text-emerald">{grade}</span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4 text-sm border-t border-border pt-8 text-foreground">
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Verification Code</span>
            <span className="font-mono font-bold text-emerald">{code}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Issued Date</span>
            <span className="font-bold">{issuedAt}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Expiration Date</span>
            <span className="font-bold">{expiresAt}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Assessment Frequency</span>
            <span className="font-bold">Continuous Weekly</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="text-center pt-8 border-t border-border">
          <p className="text-[10px] text-muted-foreground/60 max-w-lg mx-auto leading-relaxed">
            <strong>Important Notice:</strong> The VERATIS Verified badge confirms that the assessed domain met VERATIS's predefined security assessment criteria at the time of evaluation.
            It does not guarantee immunity from cyber threats, undiscovered vulnerabilities or future security incidents.
          </p>
        </div>
      </div>
    </div>
  );
}