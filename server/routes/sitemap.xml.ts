export default defineEventHandler(async (event) => {
  const urls = [
    ...PAGES.map(([p]) => `  <url><loc>${SITE_URL}${p}</loc></url>`),
    ...(await blogPosts(event)).map((p: any) => {
      const d = p.date ? new Date(p.date) : null;
      const lastmod = d && !isNaN(+d) ? `<lastmod>${d.toISOString().slice(0, 10)}</lastmod>` : "";
      return `  <url><loc>${SITE_URL}${encodeURI(p._path)}</loc>${lastmod}</url>`;
    }),
  ].join("\n");

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
});
