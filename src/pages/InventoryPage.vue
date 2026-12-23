<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search, TriangleAlert } from '@lucide/vue'
import { inventoryItems as inventory, type InventoryItem } from '../inventoryData'

const router = useRouter()
const search = ref('')
const activeFilter = ref('All stock levels')
const filters = ['All stock levels', 'Low stock', 'Out of stock', 'In stock']

const filteredInventory = computed(() => {
  const term = search.value.trim().toLowerCase()
  return inventory.value.filter((item) => {
    const matchesSearch = !term || `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(term)
    const isLow = item.quantity > 0 && item.quantity <= item.minimum
    const isOut = item.quantity === 0
    const matchesFilter = activeFilter.value === 'All stock levels'
      || (activeFilter.value === 'Low stock' && isLow)
      || (activeFilter.value === 'Out of stock' && isOut)
      || (activeFilter.value === 'In stock' && !isLow && !isOut)
    return matchesSearch && matchesFilter
  })
})

const attentionItems = computed(() => inventory.value.filter((item) => item.quantity <= item.minimum))

function statusFor(item: InventoryItem) {
  if (item.quantity === 0) return { label: 'Out of stock', className: 'bg-[#FBEAE6] text-[#A64A36]' }
  if (item.quantity <= item.minimum) return { label: 'Low stock', className: 'bg-[#FFF0DB] text-[#A36A39]' }
  return { label: 'In stock', className: 'bg-[#EDF3EA] text-[#58754F]' }
}

function openUpdate(item: InventoryItem) {
  void router.push(`/admin/inventory/${item.id}/update`)
}

function restockInventory() {
  void router.push('/admin/inventory/restock')
}
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 class="text-xl font-semibold text-[#352820]">Everything your bar needs</h2>
        <p class="mt-1 text-xs text-[#A09286]">Track ingredients, stay ahead of low stock and reduce waste</p>
      </div>
      <button
        type="button"
        class="h-10 shrink-0 rounded-md bg-[#5A3528] px-5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#45271E]"
        @click="restockInventory"
      >
        Restock Inventory
      </button>
    </div>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Inventory items</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">32</p>
        <p class="mt-1 text-[11px] text-[#A09286]">28 ingredients · 4 supplies</p>
      </article>
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Low-stock alerts</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">{{ attentionItems.length }}</p>
        <p class="mt-1 text-[11px] text-[#A09286]">Reorder recommended</p>
      </article>
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Inventory value</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">$4,285.60</p>
        <p class="mt-1 text-[11px] text-[#A09286]">At current purchase cost</p>
      </article>
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Restocked this week</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">8</p>
        <p class="mt-1 text-[11px] text-[#A09286]">Last delivery today, 07:30</p>
      </article>
    </div>

    <button
      v-if="attentionItems.length"
      type="button"
      class="flex w-full items-center gap-3 rounded-lg border border-[#F0D9C7] bg-[#FFF6EC] px-4 py-3 text-left"
      @click="activeFilter = 'Low stock'"
    >
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5DFC9] text-[#A36A39]">
        <TriangleAlert :size="18" />
      </span>
      <span class="min-w-0 flex-1">
        <strong class="block text-sm font-semibold text-[#4A362A]">{{ attentionItems.length }} ingredients need your attention</strong>
        <span class="mt-0.5 block truncate text-xs text-[#9A7E6B]">
          {{ attentionItems.map((item) => item.name).join(', ') }} are below their reorder levels.
        </span>
      </span>
      <span class="ml-auto shrink-0 text-xs font-semibold text-[#80604F]">Restock now →</span>
    </button>

    <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div class="flex h-10 items-center rounded-md border border-[#E5DACF] bg-white px-3">
        <Search :size="15" class="shrink-0 text-[#9A8A7D]" />
        <input v-model="search" class="h-full w-full bg-transparent pl-2 text-xs text-[#352820] outline-none" placeholder="Search ingredients or SKU..." />
      </div>
      <div class="flex gap-2">
        <select v-model="activeFilter" class="h-10 rounded-md border border-[#E5DACF] bg-white px-3 text-xs font-medium text-[#594638] outline-none">
          <option v-for="filter in filters" :key="filter">{{ filter }}</option>
        </select>
        <button type="button" class="h-10 rounded-md border border-[#E5DACF] bg-white px-4 text-xs font-medium text-[#594638]">Stock history</button>
      </div>
    </div>

    <article class="overflow-hidden rounded-lg border border-[#E8DFD5] bg-white">
      <div class="border-b border-[#EEE7DF] px-5 py-4">
        <h2 class="text-sm font-semibold text-[#382A20]">Stock overview</h2>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[780px] text-left text-xs">
          <thead class="text-[10px] font-semibold uppercase tracking-wide text-[#A09286]">
            <tr>
              <th class="px-5 py-3">Item / Ingredient</th>
              <th class="px-3 py-3">SKU</th>
              <th class="px-3 py-3">In stock</th>
              <th class="px-3 py-3">Reorder at</th>
              <th class="px-3 py-3">Status</th>
              <th class="px-3 py-3">Last restock</th>
              <th class="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredInventory" :key="item.id" class="border-t border-[#F0EBE5] text-[#594638]">
              <td class="px-5 py-4 font-medium text-[#352820]">{{ item.name }}</td>
              <td class="px-3 py-4 text-[#A09286]">{{ item.sku }}</td>
              <td class="px-3 py-4">{{ item.quantity.toFixed(item.unit === 'kg' || item.unit === 'L' ? 2 : 0) }} {{ item.unit }}</td>
              <td class="px-3 py-4 text-[#80604F]">{{ item.reorderAt.toFixed(item.unit === 'kg' || item.unit === 'L' ? 2 : 0) }} {{ item.unit }}</td>
              <td class="px-3 py-4">
                <span class="inline-flex rounded-md px-2 py-1 text-[10px] font-semibold" :class="statusFor(item).className">
                  {{ statusFor(item).label }}
                </span>
              </td>
              <td class="px-3 py-4 text-[#A09286]">{{ item.lastRestock }}</td>
              <td class="px-5 py-4 text-right">
                <button type="button" class="font-semibold text-[#80604F] hover:text-[#4B2E22]" @click="openUpdate(item)">Adjust</button>
              </td>
            </tr>
            <tr v-if="filteredInventory.length === 0">
              <td colspan="7" class="px-5 py-12 text-center text-sm text-[#907E70]">No inventory items found.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="border-t border-[#F0EBE5] px-5 py-3 text-[11px] text-[#A09286]">
        Showing {{ filteredInventory.length }} of {{ inventory.length }} results
      </div>
    </article>
  </section>
</template>
