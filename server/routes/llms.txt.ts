// A plain-text map of the site for AI agents, in the llms.txt convention.
export default defineEventHandler(async (event) => {
  const posts = await blogPosts(event);
  setHeader(event, "content-type", "text/plain; charset=utf-8");
  return `# Vishnu Jayadevan

> Personal site of Vishnu Jayadevan, a software engineer in Bangalore, India. Chief Architect and Head of AI at Finmo; previously six years at DeepSource. Writing on distributed systems and software architecture.

## Pages

${PAGES.map(([p, t, d]) => `- [${t}](${SITE_URL}${p}): ${d}`).join("\n")}

## Blog posts

${posts.map((p: any) => `- [${p.title}](${SITE_URL}${p._path}): ${p.description ?? ""}`).join("\n")}

## Feeds

- [RSS](${SITE_URL}/rss.xml)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
});
