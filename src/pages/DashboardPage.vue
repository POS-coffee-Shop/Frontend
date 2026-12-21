<script setup lang="ts">
import { Coffee, DollarSign, Package, ShoppingBag, TrendingUp } from '@lucide/vue'

const stats = [
  { label: 'Today sales', value: '$1,248.50', change: '+12.5%', icon: DollarSign },
  { label: 'Orders', value: '86', change: '+8.2%', icon: ShoppingBag },
  { label: 'Products', value: '42', change: '+4 items', icon: Coffee },
  { label: 'Low stock', value: '6', change: 'Needs review', icon: Package },
]

const recentOrders = [
  { id: '#ORD-1048', customer: 'Walk-in customer', items: 3, total: '$18.50', status: 'Completed' },
  { id: '#ORD-1047', customer: 'Sophia Lee', items: 2, total: '$12.00', status: 'Completed' },
  { id: '#ORD-1046', customer: 'Walk-in customer', items: 5, total: '$31.25', status: 'Preparing' },
  { id: '#ORD-1045', customer: 'Noah Martin', items: 2, total: '$9.75', status: 'Completed' },
]
</script>

<template>
  <section class="space-y-6">
    <div>
      <h2 class="text-xl font-semibold text-[#352820]">Good morning, admin1</h2>
      <p class="mt-1 text-sm text-[#907E70]">Here is what is happening in your shop today.</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article v-for="stat in stats" :key="stat.label" class="rounded-lg border border-[#E7DED4] bg-white p-5">
        <div class="flex items-center justify-between">
          <div class="grid h-10 w-10 place-items-center rounded-md bg-[#F3ECE5] text-[#5B4235]">
            <component :is="stat.icon" :size="20" />
          </div>
          <TrendingUp :size="16" class="text-[#58754F]" />
        </div>
        <p class="mt-5 text-xs font-medium text-[#907E70]">{{ stat.label }}</p>
        <p class="mt-1 text-2xl font-semibold text-[#352820]">{{ stat.value }}</p>
        <p class="mt-2 text-xs font-medium text-[#58754F]">{{ stat.change }}</p>
      </article>
    </div>

    <div class="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,.7fr)]">
      <article class="rounded-lg border border-[#E7DED4] bg-white p-5">
        <div class="mb-6 flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-[#352820]">Sales overview</h3>
            <p class="mt-1 text-xs text-[#907E70]">Revenue from the last 7 days</p>
          </div>
          <button class="rounded-md border border-[#E4DBD2] px-3 py-2 text-xs text-[#594638]">This week</button>
        </div>
        <div class="flex h-64 items-end gap-3 rounded-md bg-[#FBF9F6] px-4 pb-4 pt-8">
          <div v-for="(height, index) in [44,58,38,72,64,88,76]" :key="index" class="flex h-full flex-1 items-end">
            <div class="w-full rounded-t bg-[#80604F]" :style="{ height: `${height}%` }" />
          </div>
        </div>
      </article>

      <article class="rounded-lg border border-[#E7DED4] bg-white p-5">
        <h3 class="font-semibold text-[#352820]">Top products</h3>
        <div class="mt-5 space-y-5">
          <div v-for="item in [{name:'Cappuccino',value:'124 sold'},{name:'Iced Latte',value:'98 sold'},{name:'Croissant',value:'76 sold'},{name:'Americano',value:'61 sold'}]" :key="item.name" class="flex items-center justify-between border-b border-[#F0EBE5] pb-4 last:border-0">
            <span class="text-sm text-[#594638]">{{ item.name }}</span>
            <span class="text-xs font-semibold text-[#352820]">{{ item.value }}</span>
          </div>
        </div>
      </article>
    </div>

    <article class="overflow-hidden rounded-lg border border-[#E7DED4] bg-white">
      <div class="border-b border-[#F0EBE5] px-5 py-4"><h3 class="font-semibold text-[#352820]">Recent orders</h3></div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-[#FBF9F6] text-xs text-[#907E70]"><tr><th class="px-5 py-3">Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
          <tbody><tr v-for="order in recentOrders" :key="order.id" class="border-t border-[#F0EBE5] text-[#594638]"><td class="px-5 py-4 font-medium text-[#352820]">{{ order.id }}</td><td>{{ order.customer }}</td><td>{{ order.items }}</td><td>{{ order.total }}</td><td><span class="rounded-full bg-[#EEF3EA] px-2 py-1 text-xs font-medium text-[#58754F]">{{ order.status }}</span></td></tr></tbody>
        </table>
      </div>
    </article>
  </section>
</template>
