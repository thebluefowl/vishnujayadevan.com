<template>
  <form role="search" class="relative" @submit.prevent="emit('next')">
    <button type="button" aria-label="Search" title="Search" :aria-expanded="searching" class="w-11 h-11 grid place-items-center border border-black bg-paper text-[20px] hover:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" @click="toggleSearch"><Icon name="mdi:magnify" /></button>
    <!-- the field opens out of the icon: same height, sharing its left border -->
    <div v-if="searching" class="absolute top-0 right-full -mr-px flex items-baseline h-11 w-56 md:w-72 border border-black bg-paper px-3.5">
      <input ref="searchBox" v-model="query" type="search" aria-label="Search the shelf by title, author or subject" placeholder="Title, author or subject" class="min-w-0 flex-1 h-[42px] bg-transparent font-garamond italic text-[19px] placeholder:text-gray-500 focus:outline-none [&::-webkit-search-cancel-button]:hidden" @keydown.esc="toggleSearch" />
      <span v-if="query.trim()" role="status" class="pl-3 font-mono text-[11px] tracking-[0.04em] text-gray-600 whitespace-nowrap">{{ count }} FOUND</span>
    </div>
  </form>
</template>

<script setup>
// the search icon and the field that opens out of it; the query is shared by the shelf and the list
defineProps({ count: { type: Number, default: 0 } });
const emit = defineEmits(["next"]); // Enter: go to the next match
const { query } = useBookSearch();
const searching = ref(!!query.value);
const searchBox = ref(null);
function toggleSearch() {
  searchBox.value?.closest("form").querySelector("button").focus(); // closing hands focus back to the icon
  searching.value = !searching.value;
  query.value = "";
  if (searching.value) nextTick(() => searchBox.value?.focus());
}
</script>
