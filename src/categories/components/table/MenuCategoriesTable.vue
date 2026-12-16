<script setup lang="ts">
import MenuCategoryRow from './MenuCategoryRow.vue'
import type { Category } from '../../types/category'

defineProps<{ categories: Category[] }>()
defineEmits<{ edit: [category: Category]; delete: [category: Category] }>()
</script>

<template>
  <section class="table-panel" aria-labelledby="category-table-title">
    <h2 id="category-table-title">Menu categories</h2>
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">Category</th>
            <th scope="col">Description</th>
            <th scope="col">Products</th>
            <th scope="col">Visibility</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <MenuCategoryRow
            v-for="category in categories"
            :key="category.id"
            :category="category"
            @edit="$emit('edit', $event)"
            @delete="$emit('delete', $event)"
          />
          <tr v-if="categories.length === 0">
            <td class="empty-state" colspan="5">No categories match your search.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <footer class="table-footer">Showing {{ categories.length }} of {{ categories.length }} results</footer>
  </section>
</template>