
<script setup lang="ts">
import { ref } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'

import AdminSidebar from './adminSidebar.vue'
import AdminHeader from './adminHeader.vue'

const mobileOpen = ref(false)
const userName = 'admin1'
const userRole = 'Administrator'
const route = useRoute()
const title = computed(() =>
  typeof route.meta.title === 'string' ? route.meta.title : 'Admin Dashboard',
)
</script>

<template>
  <div class="min-h-screen bg-[#F5EFE6] md:flex">
    <AdminSidebar
      :mobile-open="mobileOpen"
      @close="mobileOpen = false"
    />

    <div class="min-w-0 flex-1">
      <AdminHeader
        :title="title"
        :user-name="userName"
        :user-role="userRole"
        @toggle-sidebar="mobileOpen = !mobileOpen"
        />

      <main class="p-4 sm:p-6 lg:p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>
