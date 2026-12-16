<script setup lang="ts">
import Sidebar from './Sidebar.vue'
import Topbar from './Topbar.vue'

defineProps<{ search: string }>()
defineEmits<{ 'update:search': [value: string] }>()
</script>

<template>
  <div class="app-shell" id="categories">
    <Sidebar />
    <div class="main-column">
      <Topbar :model-value="search" @update:model-value="$emit('update:search', $event)" />
      <main class="page-content"><slot /></main>
    </div>
  </div>
</template>