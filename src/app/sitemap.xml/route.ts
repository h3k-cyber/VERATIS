export async function GET() {
  const url = 'https://veratis-tech.vercel.app';
  // Use fixed modification date for sitemap entries (do not fabricate per-request dates)
  const lastmod = '2026-12-20T00:00:00.000Z';

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${url}/technology</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${url}/methodology</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${url}/pricing</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${url}/request-access</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${url}/sample-report</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${url}/sample-certificate</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${url}/terms</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${url}/privacy</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${url}/verification-policy</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${url}/badge-usage-policy</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.6</priority>
  </url>
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}