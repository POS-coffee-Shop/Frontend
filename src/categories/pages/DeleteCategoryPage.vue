<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCategories } from '../hooks/useCategories'

const route = useRoute()
const router = useRouter()
const { categories, deleteCategory } = useCategories()
const category = computed(() => categories.value.find((item) => item.id === route.params.id))

function confirmDelete() {
  if (!category.value) return
  const name = category.value.name
  deleteCategory(category.value.id)
  void router.push({ path: '/categories', query: { success: `${name} was deleted successfully.` } })
}
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold text-[#352820]">Delete category</h2>

    <section class="mt-6 overflow-hidden rounded-lg border border-[#E7DED4] bg-white">
      <article v-if="category" class="mx-auto my-8 w-[calc(100%-4rem)] max-w-155 rounded-lg border border-[#EBE3DA] p-6">
        <h3 class="text-base font-semibold text-[#352820]">Delete category?</h3>
        <p class="mt-1 text-xs text-[#907E70]">
          Delete <span class="font-medium text-[#594638]">{{ category.name }}</span> from your menu.
        </p>

        <div class="mt-6">
          <p class="text-xs text-[#594638]">No products are assigned to this category.</p>
          <p class="mt-1 text-[11px] text-[#A2978B]">Past transactions will be preserved.</p>
          <span class="mt-4 inline-flex rounded-full bg-[#F3EDE7] px-3 py-1 text-[11px] text-[#806B5B]">
            {{ category.itemCount }} products assigned
          </span>
        </div>

        <div class="mt-8 flex justify-end gap-3">
          <button type="button" class="h-10 rounded-md border border-[#E4DBD2] px-4 text-xs text-[#594638] hover:bg-[#F8F5F1]" @click="router.push('/categories')">
            Cancel
          </button>
          <button type="button" class="h-10 rounded-md bg-[#A66A50] px-4 text-xs font-semibold text-white hover:bg-[#854C38]" @click="confirmDelete">
            Delete category
          </button>
        </div>
      </article>

      <p v-else class="p-8 text-sm text-[#907E70]">Category not found.</p>
    </section>
  </div>
</template>
