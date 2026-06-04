import { tools } from '../data/tools.js';

// 手写 sitemap，避免 @astrojs/sitemap 在非 ASCII 路径下的 bug。
// 新增工具会自动收录（因为读的是 tools.js）。
export async function GET({ site }) {
  const base = site?.href?.replace(/\/$/, '') ?? '';
  const paths = ['', '/about', ...tools.map((t) => `/${t.slug}`)];
  const urls = paths
    .map(
      (p) =>
        `  <url><loc>${base}${p}</loc><changefreq>weekly</changefreq></url>`
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
