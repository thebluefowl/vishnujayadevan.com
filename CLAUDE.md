# vishnujayadevan.com

Personal site. Nuxt 3 + @nuxt/content v2, Tailwind, pnpm. Static output only.

## Commands

- `pnpm dev` — dev server on http://localhost:3000
- `pnpm generate` — production build into `.output/public` (also rebuilds OG images and flattens blog routes). Run it before pushing; stop the dev server first.
- No tests, no linter, no CI. History is direct commits to `main`, messages like `reading: ...`, `now: ...`.
- `wrangler.jsonc` serves `.output/public` as static assets. Never run a deploy command unless asked.

## Layout

- `content/*.md` — page copy. `content/blog/*.md` — posts (frontmatter: `title description category kind date`).
- `pages/` — one route per page; `components/content/` — MDC components usable from markdown.
- A new top-level page needs a line in `server/utils/site.ts` (feeds `sitemap.xml` and `llms.txt`), `components/Header.vue` and the contents list in `pages/index.vue`.
- `README.md` is the unedited Nuxt starter; ignore it.

## Reading page

Books are `::book{...}` blocks, one per book, in four files:

| File | Section |
|---|---|
| `content/reading.md` | this year, plus the book in progress |
| `content/reading-2025.md` | read in 2025 |
| `content/reading-past.md` | read earlier |
| `content/reading-shelf.md` | owned, not read |

```
::book{title="Full Tilt" author="Dervla Murphy" status="in-progress" year=1965 pages=235 subjects="Travel · Cycling · Ireland to India" call="910.4"}
::
```

- `status`: `in-progress`, `shelf` or `dnf`. Leave it out for a finished book and give `stars` (halves allowed) instead.
- `year` is first publication; `pages` sets the spine thickness on the 3D shelf.
- `subjects`: two or three library-style headings joined by ` · `.
- `call`: Dewey number, or `FIC` for any fiction. The first digit decides the shelf section, so check a real catalogue (Open Library) when unsure.
- `series`: same value on each volume draws a bracket over them on the shelf.
- Malayalam books keep title and author in Malayalam script.
- One entry per title, even when several copies are owned.

**When adding or renaming a book, also add its title to `data/reading-topics.json`** (title → search topics, lowercase). Search finds a book by its own words plus these topics; without an entry it only matches title, author, subjects and broad class words. For Malayalam titles include Latin spellings of title and author.

Code: `components/content/Book.vue` (list row), `components/ReadingShelf.vue` (three.js shelf), `components/ReadingSearch.vue` and `composables/useBookSearch.ts` (search, shared by both views), `pages/reading/[...slug].vue` (loads the four files).

## Style

- Brief, minimal changes; comment only the why.
- Check visual changes in the browser at both phone and desktop widths — the shelf lays out differently.
