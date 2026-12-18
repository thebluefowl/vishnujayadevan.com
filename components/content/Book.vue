<template>
  <li v-show="shown" class="flex items-baseline justify-between gap-x-6 py-4 border-b border-[#ddd8cf]">
    <div class="min-w-0 flex-1">
      <em class="font-garamond text-[22px] leading-[1.2]">{{ title }}</em>
      <span class="font-garamond text-[18px] text-gray-600 block md:inline md:ml-3.5">{{ author }}</span>
    </div>
    <span v-if="trail" class="font-mono text-[12px] text-gray-600 shrink-0 whitespace-nowrap">{{ trail }}</span>
  </li>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  author: string;
  stars?: string;
  status?: "completed" | "in-progress" | "shelf" | "dnf";
  // used by the 3D shelf only; declared so they don't fall through as <li> attributes
  year?: string | number;
  pages?: string | number;
  subjects?: string;
  call?: string;
  series?: string;
}>();

// the list view hides the books a search does not match
const { qs } = useBookSearch();
const keys = bookKeys(props);
const shown = computed(() => bookMatches(keys, qs.value));

const trail = computed(() => {
  if (props.status === "in-progress") return "in progress";
  if (props.status === "shelf") return "on the shelf";
  if (props.status === "dnf") return "did not finish";
  const n = Number(props.stars);
  return Number.isFinite(n) && n > 0 ? "★".repeat(Math.floor(n)) + (n % 1 ? "½" : "") : "";
});
</script>
