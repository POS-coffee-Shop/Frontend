<script setup lang="ts">
import type { Category } from '../../types/category'

defineProps<{ category: Category }>()
const emit = defineEmits<{ close: []; confirm: [] }>()
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <section class="modal-panel delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-category-title">
      <div class="modal-heading">
        <div>
          <h2 id="delete-category-title">Delete category?</h2>
          <p>Delete {{ category.name }} from your menu.</p>
        </div>
        <button class="modal-close" aria-label="Close dialog" @click="emit('close')">×</button>
      </div>
      <p v-if="category.itemCount === 0" class="delete-copy">No products are assigned to this category.<br /><span>Past transactions will be preserved.</span></p>
      <p v-else class="delete-copy">{{ category.itemCount }} products are assigned to this category. They will need a new category.</p>
      <span class="assigned-badge">{{ category.itemCount }} {{ category.itemCount === 1 ? 'product' : 'products' }} assigned</span>
      <div class="modal-actions">
        <button class="quiet-button" @click="emit('close')">Cancel</button>
        <button class="danger-button" @click="emit('confirm')">Delete category</button>
      </div>
    </section>
  </div>
</template>