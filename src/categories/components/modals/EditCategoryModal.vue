<script setup lang="ts">
import { ref } from 'vue'
import type { Category } from '../../types/category'

const props = defineProps<{ category: Category }>()
const emit = defineEmits<{ close: []; submit: [category: Category] }>()
const name = ref(props.category.name)
const description = ref(props.category.description)
const displayOrder = ref(props.category.displayOrder)
const isVisible = ref(props.category.isVisible)

function submit() {
  const trimmedName = name.value.trim()
  if (!trimmedName) return
  emit('submit', { ...props.category, name: trimmedName, description: description.value.trim(), displayOrder: displayOrder.value, isVisible: isVisible.value })
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="edit-category-title">
      <div class="modal-heading">
        <div>
          <h2 id="edit-category-title">Edit category</h2>
          <p>Changes apply to every product in this category.</p>
        </div>
        <button class="modal-close" aria-label="Close dialog" @click="emit('close')">×</button>
      </div>
      <form class="category-form" @submit.prevent="submit">
        <label>Category name<input v-model="name" autofocus required maxlength="60" /></label>
        <label>Description<input v-model="description" maxlength="120" /></label>
        <label class="short-field">Display order<input v-model.number="displayOrder" type="number" min="1" required /></label>
        <label class="visibility-toggle"><input v-model="isVisible" type="checkbox" /> Visible on POS checkout</label>
        <div class="modal-actions">
          <button type="button" class="quiet-button" @click="emit('close')">Cancel</button>
          <button type="submit" class="primary-button">Save changes</button>
        </div>
      </form>
    </section>
  </div>
</template>