
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  LayoutDashboard,
  Users,
  Coffee,
  Shapes,
  Package,
  ShoppingBasket,
  History,
  ChartColumn,
  Settings,
  X,
} from 'lucide-vue-next'

defineProps<{
  mobileOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const route = useRoute()
const router = useRouter()

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { label: 'Users', icon: Users, path: '/admin/users' },
  { label: 'Products', icon: Coffee, path: '/admin/products' },
  { label: 'Categories', icon: Shapes, path: '/admin/categories' },
  { label: 'Inventory', icon: Package, path: '/admin/inventory' },
  { label: 'POS Checkout', icon: ShoppingBasket, path: '/admin/checkout' },
  { label: 'Sales History', icon: History, path: '/admin/sales' },
  { label: 'Reports', icon: ChartColumn, path: '/admin/reports' },
  { label: 'Settings', icon: Settings, path: '/admin/settings' },
]

const isActive = (path: string) => {
  if (path === '/admin') {
    return route.path === '/admin'
  }

  return route.path === path || route.path.startsWith(path + '/')
}

function navigateTo(path: string) {
  router.push(path)
  emit('close')
}
</script>

<template>
  <!-- Mobile overlay -->
  <div
    v-if="mobileOpen"
    class="fixed inset-0 z-40 bg-black/40 md:hidden"
    @click="emit('close')"
  />

  <aside
    :class="[
      'fixed inset-y-0 left-0 z-50 flex h-screen w-60 flex-col bg-[#4B2E22] text-white transition-transform duration-300 md:sticky md:top-0 md:translate-x-0',
      mobileOpen ? 'translate-x-0' : '-translate-x-full',
    ]"
  >
    <!-- Logo -->
    <div class="flex items-center justify-between px-7 pb-8 pt-8">
      <div>
        <h1 class="text-2xl font-bold tracking-wide">
          MORNING
        </h1>

        <p class="mt-1 text-[10px] tracking-widest text-[#D2BBAA]">
          RITUAL / COFFEE CO.
        </p>
      </div>

      <button
        class="rounded-lg p-2 hover:bg-white/10 md:hidden"
        aria-label="Close sidebar"
        @click="emit('close')"
      >
        <X :size="20" />
      </button>
    </div>

    <p class="px-7 pb-3 text-[11px] font-semibold text-[#BDA697]">
      WORKSPACE
    </p>

    <!-- Menu -->
    <nav class="flex-1 space-y-2 overflow-y-auto px-3">
      <button
        v-for="item in menuItems"
        :key="item.label"
        class="flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left text-sm transition"
        :class="isActive(item.path)
          ? 'bg-[#80594A] font-semibold text-white'
          : 'text-[#F0E5DC] hover:bg-white/10'"
        @click="navigateTo(item.path)"
      >
        <component
          :is="item.icon"
          :size="19"
          :stroke-width="1.8"
        />

        <span>{{ item.label }}</span>
      </button>
    </nav>

    <!-- Footer -->
    <div class="space-y-6 px-7 pb-7 pt-4">
    </div>
  </aside>
</template>
