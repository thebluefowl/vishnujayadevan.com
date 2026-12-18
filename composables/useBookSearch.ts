import index from "~/data/reading-topics.json";

// Search. A book answers to its own words (title, author, subjects, series), to the topics looked up for it in
// data/reading-topics.json, and, so a new book is findable before it is indexed, to the topics its words imply:
// CLASS_TOPICS by Dewey class (every matching prefix counts), IMPLIED by what its words say.
const CLASS_TOPICS: [string, string][] = [
  ["00", "computing computers technology tech software"], ["003", "science mathematics physics"], ["005", "programming code engineering"],
  ["15", "psychology mind"], ["18", "philosophy ancient"], ["2", "religion"], ["294", "hinduism mythology india indian"],
  ["30", "society sociology social"], ["32", "politics"], ["33", "economics finance money business"], ["332", "investing"], ["338", "companies industry"],
  ["355", "military war politics"], ["37", "education teaching"], ["4", "language linguistics"],
  ["5", "science"], ["52", "astronomy space physics"], ["53", "physics"], ["57", "biology life"], ["6", "applied"], ["61", "medicine health"],
  ["64", "food cooking"], ["65", "business management work"],
  ["7", "art arts"], ["74", "comics drawing"], ["77", "photography photo"], ["78", "music"], ["79", "film cinema movies"],
  ["8", "literature"], ["81", "american"], ["811", "poetry poems"], ["82", "english british"], ["822", "drama plays theatre"], ["83", "german"], ["894.8", "malayalam india indian"],
  ["91", "travel journeys"], ["93", "history"], ["94", "history europe"], ["940.53", "war second world holocaust"], ["95", "history asia"], ["954", "india indian"], ["97", "history america american politics"],
];
const IMPLIED: [RegExp, string][] = [
  [/\b(memoir|diary)\b/i, "biography autobiography"],
  [/world war|war novel|civil war|trojan war|art of war|after the war|nazi|holocaust|kindertransport|arctic convoys/i, "war"],
  [/second world war|nazi|holocaust|kindertransport|arctic convoys/i, "second world war ww2 wwii"],
  [/cook|cuisine|food|restaurant|kitchen/i, "food cooking"],
  [/startup|entrepreneur|business|management|investing|finance|okrs|nike|microsoft|zomato|\bintel\b/i, "business"],
  [/management|leadership|manager/i, "management leadership"],
  [/microsoft|devops|linux|databases|programming|software|zomato|\bintel\b/i, "technology tech"],
  [/kerala|malabar|travancore|syrian christian/i, "kerala"],
  [/india|kerala|malabar|travancore|syrian christian|puranas|mahabharata|bombay|calcutta|sundarbans|nainital|zomato/i, "india indian"],
  [/[\u0D00-\u0D7F]/, "malayalam kerala india indian"],
  [/moscow/i, "russia russian"], [/berlin|nazi germany/i, "germany german"], [/paris|riviera/i, "france"],
  [/new york|illinois|california|north carolina|hollywood/i, "america american"],
  [/humorous|comic fiction|satire|humour/i, "humour humor comedy funny"],
  [/famil|fathers|mothers|siblings/i, "family"],
  [/trees|ecology|marshland|natural history/i, "nature environment"],
  [/artificial intelligence/i, "ai"],
];
// phrases whose words would mislead on their own: "science" should not find science fiction, nor "history" natural history
const PHRASES: [RegExp, string][] = [[/science[- ]fiction|sci[- ]?fi/g, "scifi"], [/non[- ]fiction/g, "nonfiction"], [/natural history/g, "nature wildlife"], [/case histories/g, "case studies"], [/social science/g, "sociology"]];
const words = (s: unknown) => PHRASES.reduce((t, [re, w]) => t.replace(re, w), String(s).toLowerCase()).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
export function bookKeys(b: any): string[] {
  const call = String(b.call ?? ""), lit = call === "FIC" || call[0] === "8";
  const own = [b.title, b.author, b.subjects, b.series].join(" ");
  return [...new Set(words([
    own, ((index as Record<string, string[]>)[b.title] ?? []).join(" "), call === "FIC" ? "fiction literature" : lit ? "" : "nonfiction",
    lit && b.year && Number(b.year) < 1960 ? "classic classics" : "",
    ...CLASS_TOPICS.filter(([p]) => call.startsWith(p)).map((x) => x[1]),
    ...IMPLIED.filter(([re]) => re.test(own)).map((x) => x[1]),
  ].join(" ")))];
}

// every word typed must be a word the book answers to. A word in progress counts once it is six letters long,
// and one extra letter is forgiven (india/indian, art/arts): a looser match lets "art" find artificial intelligence.
// An empty search matches everything.
const hit = (k: string, q: string) => k === q || (k.startsWith(q) && (q.length >= 6 || k.length - q.length === 1));
export const bookMatches = (keys: string[], qs: string[]) => qs.every((q) => keys.some((k) => hit(k, q)));

export function useBookSearch() {
  const query = useState("book-query", () => "");
  return { query, qs: computed(() => words(query.value)) };
}
