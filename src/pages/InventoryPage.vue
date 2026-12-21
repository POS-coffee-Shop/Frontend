<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Package, Search, TriangleAlert, RefreshCw } from '@lucide/vue'
import { inventoryItems as inventory, type InventoryItem } from '../inventoryData'

const router = useRouter()

const search = ref('')
const activeFilter = ref('All')

const filters = ['All', 'Low stock', 'Out of stock']

const filteredInventory = computed(() => {
  const term = search.value.trim().toLowerCase()
  return inventory.value.filter((item) => {
    const matchesSearch = !term || `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(term)
    const isLow = item.quantity > 0 && item.quantity <= item.minimum
    const isOut = item.quantity === 0
    const matchesFilter = activeFilter.value === 'All'
      || (activeFilter.value === 'Low stock' && isLow)
      || (activeFilter.value === 'Out of stock' && isOut)
    return matchesSearch && matchesFilter
  })
})

const lowStockCount = computed(() => inventory.value.filter((item) => item.quantity > 0 && item.quantity <= item.minimum).length)
const outOfStockCount = computed(() => inventory.value.filter((item) => item.quantity === 0).length)

function statusFor(item: InventoryItem) {
  if (item.quantity === 0) return { label: 'Out of stock', className: 'bg-[#FCEBE7] text-[#A6533D]' }
  if (item.quantity <= item.minimum) return { label: 'Low stock', className: 'bg-[#FFF1DC] text-[#A87345]' }
  return { label: 'In stock', className: 'bg-[#EDF3EA] text-[#58754F]' }
}

function openUpdate(item: InventoryItem) {
  void router.push(`/inventory/${item.id}/update`)
}
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h2 class="text-xl font-semibold text-[#352820]">Inventory</h2>
        <p class="mt-1 text-sm text-[#907E70]">Monitor stock levels and update supplies.</p>
      </div>
      <button v-if="inventory[0]" type="button" class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white shadow-sm hover:bg-[#352018]" @click="openUpdate(inventory[0])">
        <RefreshCw :size="15" />
        Update stock
      </button>
    </div>

    <div class="grid gap-4 sm:grid-cols-3">
      <article class="rounded-lg border border-[#E7DED4] bg-white p-5">
        <div class="flex h-10 w-10 items-center justify-center rounded-md bg-[#F3ECE5] text-[#80604F]"><Package :size="20" /></div>
        <p class="mt-4 text-xs font-medium text-[#907E70]">Inventory items</p>
        <p class="mt-1 text-2xl font-semibold text-[#352820]">{{ inventory.length }}</p>
      </article>
      <article class="rounded-lg border border-[#E7DED4] bg-white p-5">
        <div class="flex h-10 w-10 items-center justify-center rounded-md bg-[#FFF1DC] text-[#A87345]"><TriangleAlert :size="20" /></div>
        <p class="mt-4 text-xs font-medium text-[#907E70]">Low stock</p>
        <p class="mt-1 text-2xl font-semibold text-[#352820]">{{ lowStockCount }}</p>
      </article>
      <article class="rounded-lg border border-[#E7DED4] bg-white p-5">
        <div class="flex h-10 w-10 items-center justify-center rounded-md bg-[#FCEBE7] text-[#A6533D]"><TriangleAlert :size="20" /></div>
        <p class="mt-4 text-xs font-medium text-[#907E70]">Out of stock</p>
        <p class="mt-1 text-2xl font-semibold text-[#352820]">{{ outOfStockCount }}</p>
      </article>
    </div>

    <article class="overflow-hidden rounded-lg border border-[#E7DED4] bg-white">
      <div class="flex flex-col gap-4 border-b border-[#F0EBE5] p-5 lg:flex-row lg:items-center lg:justify-between">
        <h3 class="text-sm font-semibold text-[#352820]">Stock items</h3>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div class="flex items-center rounded-md border border-[#E4DBD2] px-3">
            <Search :size="15" class="shrink-0 text-[#9A8A7D]" />
            <input v-model="search" class="h-9 w-full bg-transparent pl-2 text-xs text-[#352820] outline-none sm:w-52" placeholder="Search inventory" />
          </div>
          <div class="flex rounded-md border border-[#E4DBD2] p-1">
            <button v-for="filter in filters" :key="filter" type="button" class="h-7 rounded px-3 text-[11px] font-medium" :class="activeFilter === filter ? 'bg-[#4B2E22] text-white' : 'text-[#907E70] hover:bg-[#F8F5F1]'" @click="activeFilter = filter">
              {{ filter }}
            </button>
          </div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[760px] text-left text-sm">
          <thead class="bg-[#FBF9F6] text-xs font-medium text-[#907E70]">
            <tr>
              <th class="px-5 py-3">Item</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Status</th>
              <th class="pr-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredInventory" :key="item.id" class="border-t border-[#F0EBE5] text-[#594638]">
              <td class="px-5 py-4 font-medium text-[#352820]">{{ item.name }}</td>
              <td class="text-xs">{{ item.sku }}</td>
              <td>{{ item.category }}</td>
              <td class="font-medium text-[#352820]">{{ item.quantity }} {{ item.unit }}</td>
              <td><span class="rounded-full px-2 py-1 text-xs font-medium" :class="statusFor(item).className">{{ statusFor(item).label }}</span></td>
              <td class="pr-5 text-right"><button type="button" class="text-xs font-semibold text-[#80604F] hover:text-[#4B2E22]" @click="openUpdate(item)">Update</button></td>
            </tr>
            <tr v-if="filteredInventory.length === 0"><td colspan="6" class="px-5 py-10 text-center text-sm text-[#907E70]">No inventory items found.</td></tr>
          </tbody>
        </table>
      </div>
    </article>

  </section>
</template>
