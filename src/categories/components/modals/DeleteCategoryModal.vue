<script setup lang="ts">
import { X } from '@lucide/vue'
import type { Category } from '../../types/category'

const category = defineModel<Category | null>({ default: null })
const emit = defineEmits<{ confirm: [category: Category] }>()

function confirmDelete() {
  if (category.value) emit('confirm', { ...category.value })
  category.value = null
}
</script>

<template>
  <Teleport to="body">
    <div v-if="category" class="fixed inset-0 z-[80] flex items-center justify-center bg-[#4B3A30]/20 p-4" role="dialog" aria-modal="true" aria-labelledby="delete-category-title" @click.self="category = null">
      <article class="w-full max-w-xl rounded-lg bg-white p-6 shadow-xl">
        <div class="flex items-start justify-between">
          <div>
            <h2 id="delete-category-title" class="text-lg font-semibold text-[#352820]">Delete category?</h2>
            <p class="mt-1 text-xs text-[#907E70]">Delete <span class="font-medium text-[#594638]">{{ category.name }}</span> from your menu.</p>
          </div>
          <button type="button" class="rounded p-1 text-[#9A8A7D] hover:bg-[#F6F1EC]" aria-label="Close" @click="category = null"><X :size="18" /></button>
        </div>

        <div class="mt-6">
          <p class="text-xs text-[#594638]">No products are assigned to this category.</p>
          <p class="mt-1 text-[11px] text-[#A2978B]">Past transactions will be preserved.</p>
          <span class="mt-4 inline-flex rounded-full bg-[#F3EDE7] px-3 py-1 text-[11px] text-[#806B5B]">{{ category.itemCount }} products assigned</span>
        </div>

        <div class="mt-8 flex justify-end gap-3">
          <button type="button" class="h-9 rounded-md border border-[#E4DBD2] px-4 text-xs text-[#594638] hover:bg-[#F8F5F1]" @click="category = null">Cancel</button>
          <button type="button" class="h-9 rounded-md bg-[#A66A50] px-4 text-xs font-semibold text-white hover:bg-[#854C38]" @click="confirmDelete">Delete category</button>
        </div>
      </article>
    </div>
  </Teleport>
</template>