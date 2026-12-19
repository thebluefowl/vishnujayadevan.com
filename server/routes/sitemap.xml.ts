import { serverQueryContent } from "#content/server";

const SITE_URL = "https://vishnujayadevan.com";
// shortcut: pages listed by hand, add a line when a new top-level page appears
const PAGES = ["/", "/about", "/about/malayalam", "/projects", "/blog", "/reading", "/now", "/elsewhere"];

export default defineEventHandler(async (event) => {
  const docs = await serverQueryContent(event, "/blog").sort({ date: -1 }).find();
  const posts = docs.filter((d: any) => d.title && d._path && !d._path.endsWith("/_dir"));

  const urls = [
    ...PAGES.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`),
    ...posts.map((p: any) => {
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
