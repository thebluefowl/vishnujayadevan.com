// Post bodies as plain HTML for the feed. Readers strip styles and most of them
// MathML, so code loses its highlighting and maths becomes text with sub/sup.
type Node = { type: string; value?: string; tag?: string; props?: Record<string, any>; children?: Node[] };

const TAGS = new Set(
  ("p h2 h3 h4 h5 h6 ul ol li blockquote pre code em strong del a img br hr sub sup " +
    "table thead tbody tr th td figure figcaption").split(" "),
);
const VOID = new Set(["img", "br", "hr"]);
const URL_ATTRS = ["href", "src"];
const ATTRS = [...URL_ATTRS, "alt", "title", "start"];

export const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const text = (n: Node): string => n.value ?? (n.children || []).map(text).join("");

const find = (n: Node, tag: string): Node | undefined => {
  if (n.tag === tag) return n;
  for (const c of n.children || []) {
    const hit = find(c, tag);
    if (hit) return hit;
  }
};

const math = (n: Node): string => {
  const kids = n.children || [];
  const all = () => kids.map(math).join("");
  const group = (k: Node) => (/[+−⋅]/.test(text(k)) ? `(${math(k)})` : math(k));

  switch (n.tag) {
    case "annotation":
      return "";
    case "mi": {
      const s = text(n);
      return s.length === 1 ? `<em>${escapeXml(s)}</em>` : escapeXml(s);
    }
    case "mo": {
      // U+2061 is the invisible "apply function" between ln and N
      const s = text(n).replace("\u2061", " ");
      if (s === ",") return ", ";
      return /^[+−=⋅⋯≤≥<>∼]$/.test(s) ? ` ${escapeXml(s)} ` : escapeXml(s);
    }
    case "mspace":
      return " ";
    case "mfrac":
      return `${group(kids[0])}/${group(kids[1])}`;
    case "msub":
    case "munder":
      return `${math(kids[0])}<sub>${math(kids[1])}</sub>`;
    case "msup":
    case "mover":
      return `${math(kids[0])}<sup>${math(kids[1])}</sup>`;
    case "msubsup":
    case "munderover":
      return `${math(kids[0])}<sub>${math(kids[1])}</sub><sup>${math(kids[2])}</sup> `;
    case "menclose":
      return `<del>${all()}</del>`;
    default:
      return n.type === "text" ? escapeXml(n.value || "") : all();
  }
};

export const feedHtml = (n: Node, postUrl: string): string => {
  if (n.type === "text") return escapeXml(n.value || "");
  const { tag = "", props = {} } = n;
  if (tag === "style" || tag === "script") return "";

  const classes = String(props.className ?? props.class ?? "").split(/[\s,]+/);
  if (classes.includes("katex-display") || classes.includes("katex")) {
    const m = find(n, "math");
    const html = m ? math(m).replace(/ {2,}/g, " ").trim() : "";
    return classes.includes("katex-display") ? `<blockquote>${html}</blockquote>` : html;
  }

  if (tag === "pre") return `<pre><code>${escapeXml(props.code ?? text(n))}</code></pre>`;

  const inner = (n.children || []).map((c) => feedHtml(c, postUrl)).join("");
  if (!TAGS.has(tag)) return inner;

  const attrs = ATTRS.filter((a) => props[a] != null)
    .map((a) => {
      const v = URL_ATTRS.includes(a) ? new URL(props[a], postUrl).href : String(props[a]);
      return ` ${a}="${escapeXml(v)}"`;
    })
    .join("");
  return VOID.has(tag) ? `<${tag}${attrs}>` : `<${tag}${attrs}>${inner}</${tag}>`;
};
