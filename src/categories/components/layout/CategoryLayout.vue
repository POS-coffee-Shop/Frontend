<script setup lang="ts">
import Sidebar from './Sidebar.vue'
import Topbar from './Topbar.vue'
</script>

<template>
  <div>
    <Sidebar />
    <main>
      <Topbar />
      <slot />
    </main>
  </div>
</template>