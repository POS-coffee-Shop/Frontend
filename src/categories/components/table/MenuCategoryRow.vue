<script setup lang="ts">
import type { Category } from '../../types/category'

defineProps<{ category: Category }>()
defineEmits<{ edit: [category: Category]; delete: [category: Category] }>()
</script>

<template>
  <tr>
    <td class="category-name">{{ category.name }}</td>
    <td class="category-description">{{ category.description }}</td>
    <td class="product-count">{{ category.itemCount }} products</td>
    <td><span class="visibility-badge" :class="category.isVisible ? 'visible' : 'hidden'">{{ category.isVisible ? 'Visible' : 'Hidden' }}</span></td>
    <td class="row-actions">
      <button class="text-action" @click="$emit('edit', category)">Edit</button>
      <button class="text-action delete-action" @click="$emit('delete', category)">Delete</button>
    </td>
  </tr>
</template>