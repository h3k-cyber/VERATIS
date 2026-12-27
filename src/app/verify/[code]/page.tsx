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
  const status = 'verified';

  const statusStyles = {
    verified: "bg-primary/10 border-primary/30 text-primary",
    pending: "bg-warning/10 border-warning/30 text-warning",
    expired: "bg-muted border-border text-muted-foreground",
    revoked: "bg-error/10 border-error/30 text-error",
  };

  if (!isValid) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-surface-elevated border border-error/30 p-8 rounded-2xl text-center space-y-4">
          <h1 className="text-2xl font-bold text-error">Invalid Verification Code</h1>
          <p className="text-muted-foreground text-sm">The verification code provided is invalid, expired, or has been revoked.</p>
          <Link href="/" className="inline-block text-primary text-sm hover:underline font-bold">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full bg-surface-elevated border border-border p-8 md:p-12 rounded-2xl shadow-xl space-y-8">
        {/* Header */}
        <div className="text-center pb-8 border-b border-border">
          <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary font-black text-2xl mb-4 border border-primary/20">V</div>
          <h1 className="text-2xl font-bold text-foreground">{orgName}</h1>
          <p className="text-primary font-bold text-lg">{domain}</p>
        </div>

        {/* Status */}
        <div className="flex justify-center">
          <div className={`px-6 py-2 rounded-full ${statusStyles[status as keyof typeof statusStyles]} border font-black uppercase tracking-widest text-xs`}>
            VERIFIED ACTIVE
          </div>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-background/40 p-6 rounded-2xl border border-border text-center">
            <span className="text-[10px] font-black text-muted-foreground block uppercase tracking-widest mb-2">Overall Score</span>
            <span className="text-3xl font-bold text-primary">{score} / 100</span>
          </div>
          <div className="bg-background/40 p-6 rounded-2xl border border-border text-center">
            <span className="text-[10px] font-black text-muted-foreground block uppercase tracking-widest mb-2">Security Grade</span>
            <span className="text-3xl font-bold text-primary">{grade}</span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4 text-sm border-t border-border pt-8 text-foreground">
          <div className="flex justify-between py-2 border-b border-border/50">
            <span className="text-muted-foreground font-medium">Verification Code</span>
            <span className="font-mono font-bold text-primary">{code}</span>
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
          <p className="text-[10px] text-muted-foreground/70 max-w-lg mx-auto leading-relaxed">
            <strong>Important:</strong> VERATIS verification indicates that the assessed domain met predefined security assessment requirements at the time of evaluation.
            It does not guarantee immunity from cyber threats, vulnerabilities, data breaches, or future security incidents.
          </p>
        </div>
      </div>
    </div>
  );
}