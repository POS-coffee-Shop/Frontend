<script setup lang="ts">
import { BarChart3, Download, TrendingUp } from '@lucide/vue'
const reports = [
  { name: 'Daily sales report', period: 'Today', value: '$1,248.50' },
  { name: 'Weekly sales report', period: 'Dec 14-20', value: '$8,420.75' },
  { name: 'Product performance', period: 'This month', value: '42 products' },
]
</script>

<template>
  <section class="space-y-6"><div class="flex items-center justify-between"><div><h2 class="text-xl font-semibold text-[#352820]">Reports</h2><p class="mt-1 text-sm text-[#907E70]">Analyze sales and business performance.</p></div><button class="flex h-10 items-center gap-2 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white"><Download :size="15" />Export report</button></div><div class="grid gap-4 md:grid-cols-3"><article v-for="report in reports" :key="report.name" class="rounded-lg border border-[#E7DED4] bg-white p-5"><BarChart3 :size="20" class="text-[#80604F]" /><p class="mt-5 text-xs text-[#907E70]">{{ report.name }}</p><p class="mt-2 text-xl font-semibold text-[#352820]">{{ report.value }}</p><p class="mt-2 text-xs text-[#58754F]">{{ report.period }}</p></article></div><article class="rounded-lg border border-[#E7DED4] bg-white p-5"><div class="flex items-center justify-between"><h3 class="font-semibold text-[#352820]">Revenue trend</h3><TrendingUp :size="18" class="text-[#58754F]" /></div><div class="mt-6 flex h-72 items-end gap-4 rounded-md bg-[#FBF9F6] px-5 pb-5 pt-8"><div v-for="(height, index) in [36,48,42,66,58,82,74,91,68,78,88,96]" :key="index" class="flex h-full flex-1 items-end"><div class="w-full rounded-t bg-[#80604F]" :style="{ height: `${height}%` }" /></div></div></article></section>
</template>
