import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { AnalyticsBanner } from "@/components/AnalyticsBanner";

export const metadata: Metadata = {
  title: "VERATIS | Build customer trust with verifiable website security",
  description: "Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses.",
  openGraph: {
    title: "VERATIS | Build customer trust with verifiable website security",
    description: "Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses.",
    url: "https://veratis-tech.vercel.app",
    siteName: "VERATIS",
    images: [
      {
        url: "https://veratis-tech.vercel.app/og-image.svg",
        width: 1200,
        height: 630,
        alt: "VERATIS - Digital Security for Everyone",
      },
    ],
    locale: "en",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VERATIS | Build customer trust with verifiable website security",
    description: "Automated weekly external security assessments, plain-English remediation guidance and verifiable security badges built for growing businesses.",
    images: ["https://veratis-tech.vercel.app/og-image.svg"],
  },
};

// Organization structured data for homepage
const OrganizationJsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "VERATIS",
        "url": "https://veratis-tech.vercel.app",
        "logo": "https://veratis-tech.vercel.app/og-image.png",
        "description": "Digital Security for Everyone. VERATIS provides continuous security monitoring and verification for small businesses.",
      }),
    }}
  />
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <OrganizationJsonLd />
      </head>
      <body className="antialiased">
        <AnalyticsTracker />
        {children}
        <AnalyticsBanner />
      </body>
    </html>
  );
}