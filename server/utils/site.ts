import { serverQueryContent } from "#content/server";
import type { H3Event } from "h3";

export const SITE_URL = "https://vishnujayadevan.com";

// shortcut: pages listed by hand, add a line when a new top-level page appears
export const PAGES = [
  ["/", "Home", "Who I am, the latest post, and what I'm doing now."],
  ["/about", "About", "A longer introduction and work history."],
  ["/about/malayalam", "About (Malayalam)", "The About page in Malayalam."],
  ["/projects", "Projects", "Things I've built that have a public record, including a US patent on shared virtual numbers."],
  ["/blog", "Blog", "Writing on distributed systems and software architecture."],
  ["/reading", "Reading", "Books I'm reading, have read, or have on the shelf, with ratings."],
  ["/now", "Now", "What I'm focused on at the moment."],
  ["/elsewhere", "Elsewhere", "Where to find me on the rest of the internet."],
];

export const blogPosts = async (event: H3Event) =>
  (await serverQueryContent(event, "/blog").sort({ date: -1 }).find()).filter(
    (d: any) => d.title && d._path && !d._path.endsWith("/_dir"),
  );
