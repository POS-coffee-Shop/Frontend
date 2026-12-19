<script setup lang="ts">
defineProps<{ categoryCount: number; itemCount: number; mostPopular: string }>()
</script>

<template>
  <section aria-label="Category statistics" class="grid gap-4 md:grid-cols-3">
    <article class="rounded-lg border border-[#E7DED4] bg-white px-6 py-5">
      <p class="text-xs text-[#8C7A6C]">Total categories</p>
      <p class="mt-3 text-2xl font-bold text-[#352820]">{{ categoryCount }}</p>
      <p class="mt-2 text-[11px] text-[#A47A64]">Simple, organized navigation</p>
    </article>
    <article class="rounded-lg border border-[#E7DED4] bg-white px-6 py-5">
      <p class="text-xs text-[#8C7A6C]">Products organized</p>
      <p class="mt-3 text-2xl font-bold text-[#352820]">{{ itemCount }}</p>
      <p class="mt-2 text-[11px] text-[#A47A64]">Every item lives in a category</p>
    </article>
    <article class="rounded-lg border border-[#E7DED4] bg-white px-6 py-5">
      <p class="text-xs text-[#8C7A6C]">Most popular</p>
      <p class="mt-3 text-2xl font-bold text-[#352820]">{{ mostPopular }}</p>
      <p class="mt-2 text-[11px] text-[#A47A64]">62% of total revenue</p>
    </article>
  </section>
</template>