<template>
  <ManuscriptShell wide>
    <header class="pt-6 md:pt-10 pb-10 mb-10 border-b border-black">
      <h1 class="font-garamond font-normal text-[clamp(36px,5.5vw,56px)] leading-[1.08] tracking-[-0.02em] max-w-[900px] m-0">{{ page?.title }}</h1>
      <p v-if="page?.lede" class="text-[22px] leading-[1.45] italic text-[#333] max-w-[760px] mt-6 mb-0" v-html="ledeHtml"></p>
    </header>

    <ContentRenderer
      v-if="page"
      :value="page"
      class="max-w-[760px] font-garamond text-[20px] leading-[1.65] text-black
        [&_p]:mt-0 [&_p]:mb-[1.1em]
        [&_h2]:mt-[1.8em] [&_h2]:mb-[0.3em] [&_h2:first-child]:mt-0 [&_h2]:text-[30px] [&_h2]:leading-[1.15] [&_h2]:font-medium
        [&_h2_a]:no-underline [&_h2_a]:text-inherit
        [&_h2+p]:text-[17px] [&_h2+p]:text-gray-600
        [&_p_a]:underline [&_p_a]:decoration-1 [&_p_a]:underline-offset-[3px] [&_p_a:hover]:text-slate-500"
    />
  </ManuscriptShell>
</template>

<script setup lang="ts">
definePageMeta({ documentDriven: { page: false, surround: false } });

const { data: page } = await useAsyncData("projects-page", () =>
  queryContent("/projects").findOne()
);

useSeoMeta({
  title: () => `${page.value?.title ?? "Projects"} | Vishnu Jayadevan`,
  description: () => page.value?.description ?? "Work of mine with a public record.",
  ogTitle: () => `${page.value?.title ?? "Projects"} | Vishnu Jayadevan`,
  ogDescription: () => page.value?.description ?? "Work of mine with a public record.",
});

const ledeHtml = computed(() => useInlineMd((page.value as any)?.lede));
</script>
