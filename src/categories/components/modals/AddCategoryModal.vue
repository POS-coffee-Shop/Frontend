<script setup lang="ts">
import { ref } from 'vue'
import type { Category } from '../../types/category'

const emit = defineEmits<{
  close: []
  submit: [category: Omit<Category, 'id' | 'itemCount'>]
}>()

const name = ref('')
const description = ref('')
const displayOrder = ref(1)

function submit() {
  const trimmedName = name.value.trim()
  if (!trimmedName) return
  emit('submit', { name: trimmedName, description: description.value.trim(), displayOrder: displayOrder.value, isVisible: true })
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="add-category-title">
      <div class="modal-heading">
        <div>
          <h2 id="add-category-title">Add category</h2>
          <p>Create a clear home for every menu item.</p>
        </div>
        <button class="modal-close" aria-label="Close dialog" @click="emit('close')">×</button>
      </div>
      <form class="category-form" @submit.prevent="submit">
        <label>Category name<input v-model="name" autofocus required maxlength="60" placeholder="e.g. Seasonal specials" /></label>
        <label>Description<input v-model="description" maxlength="120" placeholder="A short description for your team" /></label>
        <label class="short-field">Display order<input v-model.number="displayOrder" type="number" min="1" required /></label>
        <div class="modal-actions">
          <button type="button" class="quiet-button" @click="emit('close')">Cancel</button>
          <button type="submit" class="primary-button">Add category</button>
        </div>
      </form>
    </section>
  </div>
</template>