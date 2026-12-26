<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Printer, RotateCcw } from '@lucide/vue'

const route = useRoute()
const router = useRouter()
const orderId = computed(() => String(route.params.id ?? 'MR-1048'))

const items = [
  { name: 'Iced Americano', detail: 'Large · Oat milk', quantity: 2, price: 5.50 },
  { name: 'Butter Croissant', detail: 'Classic', quantity: 1, price: 4.50 },
  { name: 'Matcha Latte', detail: 'Medium · Regular milk', quantity: 1, price: 6.80 },
]

function printReceipt() {
  window.print()
}
</script>

<template>
  <section>
    <div class="mb-5 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button type="button" class="grid h-9 w-9 place-items-center rounded-md border border-[#E5DACF] bg-white text-[#594638]" aria-label="Back to sales history" @click="router.push('/admin/sales')">
          <ArrowLeft :size="16" />
        </button>
        <div>
          <h2 class="text-xl font-semibold text-[#352820]">Order #{{ orderId }}</h2>
          <p class="mt-1 text-xs text-[#A09286]">Dec 26, 2026 · 09:54 AM</p>
        </div>
      </div>
      <span class="rounded-md bg-[#EDF3EA] px-2.5 py-1.5 text-[10px] font-semibold text-[#58754F]">Completed</span>
    </div>

    <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
      <article class="overflow-hidden rounded-lg border border-[#E8DFD5] bg-white">
        <div class="border-b border-[#EEE7DF] px-5 py-4">
          <h3 class="text-sm font-semibold text-[#352820]">Order items</h3>
        </div>
        <div class="divide-y divide-[#F0EBE5] px-5">
          <div v-for="item in items" :key="item.name" class="flex items-center justify-between gap-4 py-5">
            <div class="flex min-w-0 items-center gap-3">
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#F3ECE5] text-xs font-semibold text-[#80604F]">{{ item.quantity }}×</span>
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-[#352820]">{{ item.name }}</p>
                <p class="mt-1 text-xs text-[#A09286]">{{ item.detail }}</p>
              </div>
            </div>
            <p class="shrink-0 text-sm font-semibold text-[#352820]">${{ (item.quantity * item.price).toFixed(2) }}</p>
          </div>
        </div>
        <div class="border-t border-[#EEE7DF] px-5 py-5">
          <div class="ml-auto max-w-xs space-y-2 text-xs">
            <div class="flex justify-between text-[#907E70]"><span>Subtotal</span><span>$15.55</span></div>
            <div class="flex justify-between text-[#907E70]"><span>Tax (8%)</span><span>$1.25</span></div>
            <div class="mt-3 flex justify-between border-t border-[#EEE7DF] pt-3 text-base font-bold text-[#352820]"><span>Total</span><span>$16.80</span></div>
          </div>
        </div>
      </article>

      <aside class="space-y-5">
        <article class="rounded-lg border border-[#E8DFD5] bg-white p-5">
          <h3 class="text-sm font-semibold text-[#352820]">Order information</h3>
          <dl class="mt-4 space-y-3 text-xs">
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Customer</dt><dd class="font-medium text-[#594638]">Sophia Lee</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Order type</dt><dd class="font-medium text-[#594638]">Dine-in</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Payment</dt><dd class="font-medium text-[#594638]">Cash</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Cashier</dt><dd class="font-medium text-[#594638]">James Wilson</dd></div>
          </dl>
        </article>

        <article class="rounded-lg border border-[#E8DFD5] bg-white p-5">
          <h3 class="text-sm font-semibold text-[#352820]">Actions</h3>
          <div class="mt-4 grid gap-2">
            <button type="button" class="flex h-10 items-center justify-center gap-2 rounded-md border border-[#E5DACF] text-xs font-semibold text-[#594638]" @click="printReceipt">
              <Printer :size="15" /> Print receipt
            </button>
            <button type="button" class="flex h-10 items-center justify-center gap-2 rounded-md border border-[#E3C7BC] text-xs font-semibold text-[#A64A36]" @click="router.push(`/admin/sales/${orderId}/void`)">
              <RotateCcw :size="15" /> Void sale
            </button>
          </div>
        </article>
      </aside>
    </div>
  </section>
</template>
