<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { CalendarDays, ChevronLeft, ChevronRight, Download, Search } from '@lucide/vue'

const router = useRouter()
const search = ref('')
const activeStatus = ref('All status')

const sales = ref([
  { id: 'MR-1052', date: 'Dec 26, 2026', time: '11:28 AM', customer: 'Walk-in', cashier: 'Olivia', type: 'Dine-in', payment: 'Card', total: 24.50, status: 'Completed' },
  { id: 'MR-1051', date: 'Dec 26, 2026', time: '11:06 AM', customer: 'Emma Wilson', cashier: 'Olivia', type: 'Takeaway', payment: 'Cash', total: 18.75, status: 'Completed' },
  { id: 'MR-1050', date: 'Dec 26, 2026', time: '10:42 AM', customer: 'Walk-in', cashier: 'James', type: 'Dine-in', payment: 'Card', total: 12.40, status: 'Voided' },
  { id: 'MR-1049', date: 'Dec 26, 2026', time: '10:18 AM', customer: 'Noah Martin', cashier: 'Olivia', type: 'Takeaway', payment: 'Card', total: 31.25, status: 'Completed' },
  { id: 'MR-1048', date: 'Dec 26, 2026', time: '09:54 AM', customer: 'Sophia Lee', cashier: 'James', type: 'Dine-in', payment: 'Cash', total: 16.80, status: 'Completed' },
])

const filteredSales = computed(() => {
  const term = search.value.trim().toLowerCase()
  return sales.value.filter((sale) => {
    const matchesSearch = !term || `${sale.id} ${sale.customer} ${sale.payment}`.toLowerCase().includes(term)
    const matchesStatus = activeStatus.value === 'All status' || sale.status === activeStatus.value
    return matchesSearch && matchesStatus
  })
})

function openOrder(id: string) {
  void router.push(`/admin/sales/${id}`)
}

function exportSales() {
  const header = 'Order,Date,Time,Customer,Cashier,Payment,Total,Status'
  const rows = filteredSales.value.map((sale) => [sale.id, sale.date, sale.time, sale.customer, sale.cashier, sale.payment, sale.total.toFixed(2), sale.status].join(','))
  const url = URL.createObjectURL(new Blob([[header, ...rows].join('\n')], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'sales-history.csv'
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 class="text-xl font-semibold text-[#352820]">Sales history</h2>
        <p class="mt-1 text-xs text-[#A09286]">Review and manage completed orders</p>
      </div>
      <button type="button" class="flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-[#E5DACF] bg-white px-4 text-xs font-semibold text-[#594638]" @click="exportSales">
        <Download :size="15" /> Export
      </button>
    </div>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Total sales</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">$1,248.50</p>
        <p class="mt-1 text-[11px] text-[#58754F]">+12.5% from yesterday</p>
      </article>
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Orders</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">86</p>
        <p class="mt-1 text-[11px] text-[#58754F]">+8.2% from yesterday</p>
      </article>
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Average order</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">$14.52</p>
        <p class="mt-1 text-[11px] text-[#A09286]">Across all payments</p>
      </article>
      <article class="rounded-lg border border-[#ECE5DD] bg-white px-5 py-4">
        <p class="text-xs font-medium text-[#9A8A7D]">Voided sales</p>
        <p class="mt-2 text-2xl font-semibold text-[#352820]">$12.40</p>
        <p class="mt-1 text-[11px] text-[#A64A36]">1 voided order today</p>
      </article>
    </div>

    <article class="overflow-hidden rounded-lg border border-[#E8DFD5] bg-white">
      <div class="grid gap-3 border-b border-[#EEE7DF] p-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center">
        <div class="flex h-10 items-center rounded-md border border-[#E5DACF] px-3">
          <Search :size="15" class="shrink-0 text-[#9A8A7D]" />
          <input v-model="search" class="h-full w-full bg-transparent pl-2 text-xs text-[#352820] outline-none" placeholder="Search orders, customer or payment" />
        </div>
        <button type="button" class="flex h-10 items-center gap-2 rounded-md border border-[#E5DACF] px-3 text-xs font-medium text-[#594638]">
          <CalendarDays :size="15" /> Dec 26, 2026
        </button>
        <select v-model="activeStatus" class="h-10 rounded-md border border-[#E5DACF] bg-white px-3 text-xs font-medium text-[#594638] outline-none">
          <option>All status</option>
          <option>Completed</option>
          <option>Voided</option>
        </select>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[900px] text-left text-xs">
          <thead class="text-[10px] font-semibold uppercase tracking-wide text-[#A09286]">
            <tr>
              <th class="px-5 py-3">Order</th>
              <th class="px-3 py-3">Date & Time</th>
              <th class="px-3 py-3">Customer</th>
              <th class="px-3 py-3">Cashier</th>
              <th class="px-3 py-3">Payment</th>
              <th class="px-3 py-3">Total</th>
              <th class="px-3 py-3">Status</th>
              <th class="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in filteredSales" :key="sale.id" class="border-t border-[#F0EBE5] text-[#594638]">
              <td class="px-5 py-4 font-semibold text-[#352820]">#{{ sale.id }}</td>
              <td class="px-3 py-4"><p>{{ sale.date }}</p><p class="mt-1 text-[10px] text-[#A09286]">{{ sale.time }}</p></td>
              <td class="px-3 py-4">{{ sale.customer }}</td>
              <td class="px-3 py-4">{{ sale.cashier }}</td>
              <td class="px-3 py-4">{{ sale.payment }}</td>
              <td class="px-3 py-4 font-semibold text-[#352820]">${{ sale.total.toFixed(2) }}</td>
              <td class="px-3 py-4">
                <span class="inline-flex rounded-md px-2 py-1 text-[10px] font-semibold" :class="sale.status === 'Completed' ? 'bg-[#EDF3EA] text-[#58754F]' : 'bg-[#FBEAE6] text-[#A64A36]'">{{ sale.status }}</span>
              </td>
              <td class="px-5 py-4 text-right"><button type="button" class="font-semibold text-[#80604F] hover:text-[#4B2E22]" @click="openOrder(sale.id)">View</button></td>
            </tr>
            <tr v-if="filteredSales.length === 0"><td colspan="8" class="px-5 py-12 text-center text-sm text-[#907E70]">No sales found.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="flex items-center justify-between border-t border-[#F0EBE5] px-5 py-3 text-[11px] text-[#A09286]">
        <span>Showing {{ filteredSales.length }} of 86 results</span>
        <div class="flex items-center gap-1">
          <button type="button" class="grid h-8 w-8 place-items-center rounded-md border border-[#E5DACF] text-[#594638]" aria-label="Previous page"><ChevronLeft :size="14" /></button>
          <button type="button" class="grid h-8 w-8 place-items-center rounded-md bg-[#4B2E22] text-xs font-semibold text-white">1</button>
          <button type="button" class="grid h-8 w-8 place-items-center rounded-md text-xs text-[#594638]">2</button>
          <button type="button" class="grid h-8 w-8 place-items-center rounded-md border border-[#E5DACF] text-[#594638]" aria-label="Next page"><ChevronRight :size="14" /></button>
        </div>
      </div>
    </article>
  </section>
</template>
