<script setup lang="ts">
import { computed, ref } from 'vue'
import CategoryLayout from './components/layout/CategoryLayout.vue'
import CategoryStatsRow from './components/stats/CategoryStatsRow.vue'
import MenuCategoriesTable from './components/table/MenuCategoriesTable.vue'
import AddCategoryModal from './components/modals/AddCategoryModal.vue'
import EditCategoryModal from './components/modals/EditCategoryModal.vue'
import DeleteCategoryModal from './components/modals/DeleteCategoryModal.vue'
import { useCategories } from './hooks/useCategories'
import type { Category } from './types/category'

const { categories, addCategory, updateCategory, removeCategory } = useCategories()
const search = ref('')
const activeModal = ref<'add' | 'edit' | 'delete' | null>(null)
const selectedCategory = ref<Category | null>(null)

const filteredCategories = computed(() => {
  const query = search.value.trim().toLowerCase()
  return [...categories.value]
    .sort((first, second) => first.displayOrder - second.displayOrder)
    .filter((category) => `${category.name} ${category.description}`.toLowerCase().includes(query))
})

function openEdit(category: Category) {
  selectedCategory.value = category
  activeModal.value = 'edit'
}

function openDelete(category: Category) {
  selectedCategory.value = category
  activeModal.value = 'delete'
}

function closeModal() {
  activeModal.value = null
  selectedCategory.value = null
}

function saveNewCategory(category: Omit<Category, 'id' | 'itemCount'>) {
  addCategory(category)
  closeModal()
}

function saveCategory(category: Category) {
  updateCategory(category.id, category)
  closeModal()
}

function deleteCategory() {
  if (selectedCategory.value) removeCategory(selectedCategory.value.id)
  closeModal()
}
</script>

<template>
  <CategoryLayout v-model:search="search">
    <section class="management-page">
      <div class="page-heading">
        <div>
          <h1>A well-organized menu</h1>
          <p>Group your products so every order is easy to find.</p>
        </div>
        <button class="primary-button" @click="activeModal = 'add'"><span aria-hidden="true">＋</span> Add category</button>
      </div>

      <CategoryStatsRow :categories="categories" />

      <MenuCategoriesTable
        :categories="filteredCategories"
        @edit="openEdit"
        @delete="openDelete"
      />

      <p class="page-hint">Tip: categories appear in this order on the POS checkout screen.</p>
    </section>
  </CategoryLayout>

  <AddCategoryModal v-if="activeModal === 'add'" @close="closeModal" @submit="saveNewCategory" />
  <EditCategoryModal
    v-if="activeModal === 'edit' && selectedCategory"
    :category="selectedCategory"
    @close="closeModal"
    @submit="saveCategory"
  />
  <DeleteCategoryModal
    v-if="activeModal === 'delete' && selectedCategory"
    :category="selectedCategory"
    @close="closeModal"
    @confirm="deleteCategory"
  />
</template>