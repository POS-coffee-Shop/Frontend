<script setup lang="ts">
import { Download, Search } from '@lucide/vue'
const sales = [
  { id: '#ORD-1048', date: 'Today, 10:42 AM', customer: 'Walk-in', payment: 'Card', total: '$18.50' },
  { id: '#ORD-1047', date: 'Today, 10:16 AM', customer: 'Sophia Lee', payment: 'Cash', total: '$12.00' },
  { id: '#ORD-1046', date: 'Today, 9:58 AM', customer: 'Walk-in', payment: 'Card', total: '$31.25' },
]
</script>

<template>
  <section class="space-y-6"><div class="flex items-center justify-between"><div><h2 class="text-xl font-semibold text-[#352820]">Sales history</h2><p class="mt-1 text-sm text-[#907E70]">Review completed and refunded orders.</p></div><button class="flex h-10 items-center gap-2 rounded-md border border-[#E4DBD2] px-4 text-xs font-semibold text-[#594638]"><Download :size="15" />Export</button></div><article class="rounded-lg border border-[#E7DED4] bg-white"><div class="flex items-center justify-between border-b border-[#F0EBE5] p-5"><h3 class="font-semibold text-[#352820]">Recent sales</h3><label class="flex h-9 items-center gap-2 rounded-md border border-[#E4DBD2] px-3"><Search :size="15" /><input class="w-44 text-xs outline-none" placeholder="Search orders" /></label></div><table class="w-full text-left text-sm"><thead class="bg-[#FBF9F6] text-xs text-[#907E70]"><tr><th class="px-5 py-3">Order</th><th>Date</th><th>Customer</th><th>Payment</th><th>Total</th></tr></thead><tbody><tr v-for="sale in sales" :key="sale.id" class="border-t border-[#F0EBE5] text-[#594638]"><td class="px-5 py-4 font-medium text-[#352820]">{{ sale.id }}</td><td>{{ sale.date }}</td><td>{{ sale.customer }}</td><td>{{ sale.payment }}</td><td class="font-semibold text-[#352820]">{{ sale.total }}</td></tr></tbody></table></article></section>
</template>
