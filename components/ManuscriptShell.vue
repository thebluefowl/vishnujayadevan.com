<template>
  <div class="min-h-screen overflow-x-clip flex flex-col font-garamond bg-paper text-black">
    <Header />
    <main class="flex-grow w-full pt-16 px-6 sm:px-10 md:px-16 lg:px-20 flex justify-center">
      <article :class="['w-full min-w-0 flex flex-col', flush ? '' : 'py-14 md:py-20', wide ? 'max-w-[1120px]' : 'max-w-[920px]']">
        <slot />
      </article>
    </main>
    <!-- flush: a full-screen page, so no padding and the footer sits right under it -->
    <Footer :class="{ '!mt-0': flush }" />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ wide?: boolean; flush?: boolean }>(), { wide: false, flush: false });
</script>
