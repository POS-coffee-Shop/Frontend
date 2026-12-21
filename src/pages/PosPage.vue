<script setup lang="ts">
import { Minus, Plus, Search, ShoppingCart, Trash2 } from '@lucide/vue'
import { ref } from 'vue'
const selectedCategory = ref('All')
const categories = ['All', 'Coffee', 'Tea', 'Pastry', 'Cold drinks']
const products = [
  { name: 'Cappuccino', price: 4.5, category: 'Coffee' },
  { name: 'Iced Latte', price: 5.25, category: 'Coffee' },
  { name: 'Americano', price: 3.75, category: 'Coffee' },
  { name: 'Matcha Latte', price: 5.5, category: 'Tea' },
  { name: 'Croissant', price: 3.75, category: 'Pastry' },
  { name: 'Chocolate Muffin', price: 4.25, category: 'Pastry' },
]
const cart = ref([{ name: 'Cappuccino', price: 4.5, quantity: 1 }, { name: 'Croissant', price: 3.75, quantity: 1 }])
const subtotal = ref(8.25)
function addProduct(product: (typeof products)[number]) { const existing = cart.value.find((item) => item.name === product.name); if (existing) existing.quantity += 1; else cart.value.push({ name: product.name, price: product.price, quantity: 1 }); subtotal.value = cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0) }
</script>

<template>
  <section class="grid min-h-[calc(100vh-150px)] gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
    <article class="rounded-lg border border-[#E7DED4] bg-white p-5">
      <div class="flex items-center gap-3"><label class="flex h-11 flex-1 items-center gap-2 rounded-md border border-[#E4DBD2] px-3"><Search :size="17" class="text-[#9A8A7D]" /><input class="w-full text-sm outline-none" placeholder="Search menu" /></label></div>
      <div class="mt-5 flex gap-2 overflow-x-auto"><button v-for="category in categories" :key="category" class="h-9 shrink-0 rounded-md px-4 text-xs font-semibold" :class="selectedCategory === category ? 'bg-[#4B2E22] text-white' : 'border border-[#E4DBD2] text-[#594638]'" @click="selectedCategory = category">{{ category }}</button></div>
      <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><button v-for="product in products.filter((item) => selectedCategory === 'All' || item.category === selectedCategory)" :key="product.name" class="min-h-32 rounded-lg border border-[#E7DED4] bg-[#FBF9F6] p-4 text-left transition hover:border-[#80604F] hover:bg-white" @click="addProduct(product)"><span class="grid h-12 w-12 place-items-center rounded-md bg-[#E9DED3] text-[#80604F]"><ShoppingCart :size="20" /></span><p class="mt-4 text-sm font-semibold text-[#352820]">{{ product.name }}</p><p class="mt-1 text-xs font-medium text-[#80604F]">${{ product.price.toFixed(2) }}</p></button></div>
    </article>

    <aside class="flex min-h-[520px] flex-col rounded-lg border border-[#E7DED4] bg-white">
      <div class="border-b border-[#F0EBE5] p-5"><h3 class="font-semibold text-[#352820]">Current order</h3><p class="mt-1 text-xs text-[#907E70]">Order #1049</p></div>
      <div class="flex-1 space-y-4 p-5"><div v-for="item in cart" :key="item.name" class="flex items-center gap-3"><div class="grid h-10 w-10 place-items-center rounded-md bg-[#F3ECE5] text-xs font-semibold text-[#80604F]">{{ item.quantity }}</div><div class="flex-1"><p class="text-sm font-medium text-[#352820]">{{ item.name }}</p><p class="mt-1 text-xs text-[#907E70]">${{ item.price.toFixed(2) }}</p></div><button class="text-[#A2978B]"><Trash2 :size="16" /></button></div></div>
      <div class="border-t border-[#F0EBE5] p-5"><div class="flex justify-between text-sm text-[#594638]"><span>Subtotal</span><span>${{ subtotal.toFixed(2) }}</span></div><div class="mt-3 flex justify-between text-sm text-[#594638]"><span>Tax</span><span>${{ (subtotal * 0.08).toFixed(2) }}</span></div><div class="mt-4 flex justify-between border-t border-[#F0EBE5] pt-4 text-lg font-semibold text-[#352820]"><span>Total</span><span>${{ (subtotal * 1.08).toFixed(2) }}</span></div><button class="mt-5 h-11 w-full rounded-md bg-[#4B2E22] text-sm font-semibold text-white">Charge ${{ (subtotal * 1.08).toFixed(2) }}</button></div>
    </aside>
  </section>
</template>
