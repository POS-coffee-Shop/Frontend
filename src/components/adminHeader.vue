
<script setup lang="ts">
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from 'lucide-vue-next'

defineProps<{
  title: string
  userName: string
  userRole: string
}>()

const emit = defineEmits<{
  toggleSidebar: []
}>()


</script>

<template>
  <header
    class="flex h-[86px] items-center justify-between gap-3 border-b border-[#F0E9E2] bg-white px-4 sm:px-6 lg:px-8"
  >
    <!-- Page title -->
    <div class="flex min-w-0 items-center gap-3">
      <button
        class="rounded-lg p-2 text-[#654737] hover:bg-[#F8F4EF] md:hidden"
        aria-label="Open sidebar"
        @click="emit('toggleSidebar')"
      >
        <Menu :size="22" />
      </button>

      <h1 class="truncate text-lg font-semibold text-[#352820] md:text-xl">
        {{ title }}
      </h1>
    </div>


    <!-- Profile and notifications -->
    <div class="flex items-center gap-3 md:gap-6">
      <button
        class="relative rounded-lg p-2 text-[#80594A] hover:bg-[#F8F4EF]"
        aria-label="Notifications"
      >
        <Bell :size="22" />
        <span class="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#B96B50]" />
      </button>

      <button class="flex items-center gap-2 md:gap-3">
        <img
          src="https://i.pravatar.cc/80?img=12"
          alt="Administrator profile"
          class="h-9 w-9 rounded-full object-cover md:h-11 md:w-11"
        />

        <div class="hidden text-left sm:block">
            <p class="text-sm font-semibold text-[#352820]">
                {{ userName }}
            </p>

            <p class="mt-1 text-xs text-[#8F7D6F]">
                {{ userRole }}
            </p>
        </div>

        <ChevronDown
          :size="14"
          class="hidden text-[#8F7D6F] sm:block"
        />
      </button>
    </div>
  </header>
</template>
