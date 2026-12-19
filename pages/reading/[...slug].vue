<template>
  <ManuscriptShell wide flush>
    <h1 class="sr-only">Books I'm reading, have read, or have on the shelf.</h1>

    <div v-show="mode === 'shelf'">
      <ClientOnly>
        <ReadingShelf :shelves="shelves">
          <button type="button" aria-label="Show as list" title="Show as list" class="w-11 h-11 grid place-items-center border border-black bg-paper text-[20px] hover:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" @click="mode = 'list'"><Icon name="mdi:format-list-bulleted" /></button>
        </ReadingShelf>
        <template #fallback><div class="h-[1600px] md:h-[2200px]" /></template>
      </ClientOnly>
    </div>

    <!-- in shelf view the list stays for screen readers: it is the shelf's text alternative -->
    <div :class="mode === 'list' ? 'relative pt-14 pb-14 md:pb-20' : 'sr-only'">
      <div v-if="mode === 'list'" role="group" aria-label="View" class="absolute top-3 right-[calc(50%-50vw+1.5rem)] z-10 flex flex-col gap-2">
        <button type="button" aria-label="Show as shelf" title="Show as shelf" class="w-11 h-11 grid place-items-center border border-black bg-paper text-[20px] hover:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" @click="mode = 'shelf'"><Icon name="mdi:bookshelf" /></button>
        <ReadingSearch :count="found(reading2026) + found(reading2025) + found(readingPast) + found(readingShelf)" />
      </div>
      <section v-show="found(reading2026)" class="pt-7">
        <h2 class="font-mono font-medium text-[11px] uppercase tracking-[0.16em] text-gray-600 mb-3">2026</h2>
        <ol class="list-none m-0 p-0">
          <ContentRenderer :value="reading2026 ?? undefined" />
        </ol>
      </section>

      <section v-show="found(reading2025)" class="mt-14 border-t border-black pt-7">
        <h2 class="font-mono font-medium text-[11px] uppercase tracking-[0.16em] text-gray-600 mb-3">2025</h2>
        <ol class="list-none m-0 p-0">
          <ContentRenderer :value="reading2025 ?? undefined" />
        </ol>
      </section>

      <section v-if="booksIn(readingPast).length" v-show="found(readingPast)" class="mt-14 border-t border-black pt-7">
        <h2 class="font-mono font-medium text-[11px] uppercase tracking-[0.16em] text-gray-600 mb-3">Past</h2>
        <ol class="list-none m-0 p-0">
          <ContentRenderer :value="readingPast ?? undefined" />
        </ol>
      </section>

      <section v-show="found(readingShelf)" class="mt-14 border-t border-black pt-7">
        <h2 class="font-mono font-medium text-[11px] uppercase tracking-[0.16em] text-gray-600 mb-3">On the shelf</h2>
        <ol class="list-none m-0 p-0">
          <ContentRenderer :value="readingShelf ?? undefined" />
        </ol>
      </section>
    </div>
  </ManuscriptShell>
</template>

<script setup lang="ts">
const { data: reading2026 } = await useAsyncData("reading-2026", () =>
  queryContent("/reading").findOne()
);
const { data: reading2025 } = await useAsyncData("reading-2025", () =>
  queryContent("/reading-2025").findOne()
);
const { data: readingPast } = await useAsyncData("reading-past", () =>
  queryContent("/reading-past").findOne()
);
const { data: readingShelf } = await useAsyncData("reading-shelf", () =>
  queryContent("/reading-shelf").findOne()
);

const mode = ref<"shelf" | "list">("shelf");
// the shelf needs a wide screen: a phone shows a corner of it with unreadable spines
onMounted(() => {
  if (matchMedia("(max-width: 767px)").matches) mode.value = "list";
});

// the ::book entries in a content file
const booksIn = (doc: any) =>
  (doc?.body?.children ?? []).filter((n: any) => n.tag === "book").map((n: any) => n.props);

// how many of a file's books the search matches; sections with none are hidden
const { qs } = useBookSearch();
const found = (doc: any) => booksIn(doc).filter((b: any) => bookMatches(bookKeys(b), qs.value)).length;

// the shelf is arranged the way a library would: Dewey classes in order, fiction after, then by author surname
const CLASSES: Record<string, string> = {
  "0": "000 Computing", "1": "100 Philosophy & psychology", "2": "200 Religion", "3": "300 Social sciences",
  "4": "400 Language", "5": "500 Science", "6": "600 Applied sciences", "7": "700 Arts",
  "8": "800 Literature", "9": "900 History & travel", F: "Fiction",
};
const surname = (a: string) => String(a).split(/,| and /)[0].trim().split(/\s+/).pop() ?? "";
const classOf = (b: any) => (b.call === "FIC" ? "F" : b.call ? String(b.call)[0] : "?");
const shelves = computed(() => {
  const all = [reading2026.value, reading2025.value, readingPast.value, readingShelf.value].flatMap(booksIn).sort(
    (a: any, b: any) =>
      String(a.call ?? "~").localeCompare(String(b.call ?? "~")) ||
      surname(a.author).localeCompare(surname(b.author)) ||
      (Number(a.year) || 0) - (Number(b.year) || 0) ||
      a.title.localeCompare(b.title),
  );
  const keys = [...new Set(all.map(classOf))].sort((a, b) => (a === "?" ? 1 : b === "?" ? -1 : a === "F" ? 1 : b === "F" ? -1 : a.localeCompare(b)));
  return keys.map((k) => ({ label: CLASSES[k] ?? "Uncatalogued", books: all.filter((b: any) => classOf(b) === k) }));
});

useSeoMeta({
  title: "Reading | Vishnu Jayadevan",
  description: "Books I'm reading, have read, or have on the shelf.",
  ogTitle: "Reading | Vishnu Jayadevan",
  ogDescription: "Books I'm reading, have read, or have on the shelf.",
});
</script>
