export async function GET() {
  const robotsTxt = `User-agent: *
Allow: /
Allow: /technology
Allow: /methodology
Allow: /pricing
Allow: /request-access
Allow: /sample-report
Allow: /sample-certificate
Allow: /terms
Allow: /privacy
Allow: /verification-policy
Allow: /badge-usage-policy
Allow: /verify/
Disallow: /dashboard
Disallow: /login
Disallow: /api/
Disallow: /auth/

Sitemap: https://veratis-tech.vercel.app/sitemap.xml
`;

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}