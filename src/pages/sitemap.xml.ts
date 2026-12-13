import type { APIRoute } from 'astro';
import { SITE_PAGES, SITE_URL } from '../data/sitePages';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];

  const entries = [
    ...SITE_PAGES.map((page) => ({
      loc: `${SITE_URL}${page.href}`,
      changefreq: page.changefreq,
      priority: page.priority,
    })),
    {
      loc: `${SITE_URL}/sitemap.html`,
      changefreq: 'monthly',
      priority: '0.5',
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
