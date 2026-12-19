<script setup lang="ts">
import MenuCategoryRow from './MenuCategoryRow.vue'
import type { Category } from '../../types/category'

defineProps<{ categories: Category[] }>()
const emit = defineEmits<{ edit: [category: Category]; delete: [category: Category] }>()
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full min-w-[760px] text-left">
      <thead>
        <tr class="text-[10px] font-medium uppercase tracking-wide text-[#9A8A7D]">
          <th class="pb-4 pr-5 font-medium">Category</th>
          <th class="pb-4 pr-5 font-medium">Description</th>
          <th class="pb-4 pr-5 font-medium">Products</th>
          <th class="pb-4 pr-5 font-medium">Visibility</th>
          <th class="pb-4 font-medium">Actions</th>
        </tr>
      </thead>
      <tbody>
        <MenuCategoryRow v-for="category in categories" :key="category.id" :category="category" @edit="emit('edit', $event)" @delete="emit('delete', $event)" />
      </tbody>
    </table>
  </div>
</template>