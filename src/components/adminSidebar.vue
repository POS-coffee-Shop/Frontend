
<script setup lang="ts">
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
} from '@lucide/vue'
<<<<<<< HEAD
=======
import { RouterLink, useRoute } from 'vue-router'
>>>>>>> feature/checkout&payment

defineProps<{
  mobileOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const route = useRoute()

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Users', icon: Users },
  { label: 'Products', icon: Coffee },
  { label: 'Categories', icon: Shapes },
  { label: 'Inventory', icon: Package },
  { label: 'POS Checkout', icon: ShoppingBasket, to: '/admin/checkout' },
  { label: 'Sales History', icon: History },
  { label: 'Reports', icon: ChartColumn },
  { label: 'Settings', icon: Settings },
]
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
      <template
        v-for="item in menuItems"
        :key="item.label"
      >
        <RouterLink
          v-if="item.to"
          :to="item.to"
          class="flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left text-sm transition"
          :class="route.path.startsWith(item.to)
            ? 'bg-[#80594A] font-semibold text-white'
            : 'text-[#F0E5DC] hover:bg-white/10'"
          @click="emit('close')"
        >
          <component
            :is="item.icon"
            :size="19"
            :stroke-width="1.8"
          />

          <span>{{ item.label }}</span>
        </RouterLink>

        <button
          v-else
          type="button"
          class="flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left text-sm transition"
          :class="route.path === '/admin' && item.label === 'Dashboard'
            ? 'bg-[#80594A] font-semibold text-white'
            : 'text-[#F0E5DC] hover:bg-white/10'"
          @click="emit('close')"
        >
          <component
            :is="item.icon"
            :size="19"
            :stroke-width="1.8"
          />

          <span>{{ item.label }}</span>
        </button>
      </template>
    </nav>

    <!-- Footer -->
    <div class="space-y-6 px-7 pb-7 pt-4">
    </div>
  </aside>
</template>
