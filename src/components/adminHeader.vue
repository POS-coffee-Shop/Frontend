
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import {
  Menu,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from 'lucide-vue-next'

defineProps<{
  title: string
  userName: string
  userRole: string
}>()

const emit = defineEmits<{
  toggleSidebar: []
}>()

const showProfileMenu = ref(false)

// Close dropdown when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement

  if (!target.closest('.profile-dropdown')) {
    showProfileMenu.value = false
  }
}

// Add event listener when component is mounted
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

// Remove event listener when component is unmounted
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <header
    class="flex h-[86px] items-center justify-between gap-3 border-b border-[#F0E9E2] bg-white px-4 sm:px-6 lg:px-8"
  >
    <!-- Page title -->
    <div class="flex min-w-0 items-center gap-3">
      <button
        type="button"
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

    <!-- Notifications and profile -->
    <div class="flex items-center gap-3 md:gap-6">
      <button
        type="button"
        class="relative rounded-lg p-2 text-[#80594A] hover:bg-[#F8F4EF]"
        aria-label="Notifications"
      >
        <Bell :size="22" />
        <span
          class="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#B96B50]"
        />
      </button>

      <!-- Profile dropdown container -->
      <div class="relative profile-dropdown">
        <button
          type="button"
          class="flex items-center gap-2 rounded-xl p-2 hover:bg-[#F8F4EF] md:gap-3"
          :aria-expanded="showProfileMenu"
          aria-label="Open administrator profile menu"
          @click="showProfileMenu = !showProfileMenu"
        >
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
            class="hidden text-[#8F7D6F] transition-transform sm:block"
            :class="{ 'rotate-180': showProfileMenu }"
          />
        </button>

        <!-- Dropdown menu -->
        <div
          v-if="showProfileMenu"
          class="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-[#E5D9CE] bg-white p-2 shadow-lg"
        >
          <div class="border-b border-[#F0E9E2] px-3 py-3">
            <p class="text-sm font-semibold text-[#352820]">
              {{ userName }}
            </p>
            <p class="mt-1 text-xs text-[#8F7D6F]">
              {{ userRole }}
            </p>
          </div>

          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#594638] hover:bg-[#F8F4EF]"
            @click="showProfileMenu = false"
          >
            <UserRound :size="18" />
            My Profile
          </button>

          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#594638] hover:bg-[#F8F4EF]"
            @click="showProfileMenu = false"
          >
            <Settings :size="18" />
            Account Settings
          </button>

          <div class="my-1 border-t border-[#F0E9E2]" />

          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50"
            @click="showProfileMenu = false"
          >
            <LogOut :size="18" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
