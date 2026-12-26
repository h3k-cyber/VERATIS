export async function GET() {
  const url = 'https://veratis-tech.vercel.app';
  const lastModified = new Date().toISOString();

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${url}/technology</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${url}/methodology</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${url}/pricing</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${url}/request-access</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${url}/terms</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${url}/privacy</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${url}/verification-policy</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${url}/badge-usage-policy</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>0.6</priority>
  </url>
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}