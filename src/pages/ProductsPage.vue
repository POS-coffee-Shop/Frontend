<script setup lang="ts">
import { Plus, Search } from '@lucide/vue'
const products = [
  { name: 'Cappuccino', category: 'Coffee', price: '$4.50', stock: 48 },
  { name: 'Iced Latte', category: 'Coffee', price: '$5.25', stock: 36 },
  { name: 'Butter Croissant', category: 'Pastry', price: '$3.75', stock: 18 },
  { name: 'Chocolate Muffin', category: 'Pastry', price: '$4.25', stock: 12 },
]
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-center justify-between"><div><h2 class="text-xl font-semibold text-[#352820]">Products</h2><p class="mt-1 text-sm text-[#907E70]">Manage menu items and pricing.</p></div><button class="flex h-10 items-center gap-2 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white"><Plus :size="15" />Add product</button></div>
    <article class="rounded-lg border border-[#E7DED4] bg-white">
      <div class="flex items-center justify-between border-b border-[#F0EBE5] p-5"><h3 class="font-semibold text-[#352820]">Menu products</h3><label class="flex h-9 items-center gap-2 rounded-md border border-[#E4DBD2] px-3"><Search :size="15" class="text-[#9A8A7D]" /><input class="w-44 text-xs outline-none" placeholder="Search products" /></label></div>
      <table class="w-full text-left text-sm"><thead class="bg-[#FBF9F6] text-xs text-[#907E70]"><tr><th class="px-5 py-3">Product</th><th>Category</th><th>Price</th><th>Stock</th><th /></tr></thead><tbody><tr v-for="product in products" :key="product.name" class="border-t border-[#F0EBE5] text-[#594638]"><td class="px-5 py-4 font-medium text-[#352820]">{{ product.name }}</td><td>{{ product.category }}</td><td>{{ product.price }}</td><td>{{ product.stock }}</td><td class="pr-5 text-right"><button class="text-xs font-medium text-[#80604F]">Edit</button></td></tr></tbody></table>
    </article>
  </section>
</template>
