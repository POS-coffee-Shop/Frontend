<script setup lang="ts">
import { reactive, watch } from 'vue'
import { X } from '@lucide/vue'
import type { Category } from '../../types/category'

const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ submit: [category: Omit<Category, 'id' | 'itemCount'>] }>()
const form = reactive({ name: 'Seasonal specials', description: 'Limited-time drinks and seasonal favorites.', displayOrder: 7, status: 'Visible' as Category['status'] })

watch(open, (isOpen) => {
  if (isOpen) {
    form.name = 'Seasonal specials'
    form.description = 'Limited-time drinks and seasonal favorites.'
    form.displayOrder = 7
    form.status = 'Visible'
  }
})

function submit() {
  emit('submit', { name: form.name, description: form.description, displayOrder: form.displayOrder, status: form.status })
  open.value = false
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[80] flex items-center justify-center bg-[#4B3A30]/20 p-4" role="dialog" aria-modal="true" aria-labelledby="add-category-title" @click.self="open = false">
      <article class="w-full max-w-xl rounded-lg bg-white p-6 shadow-xl">
        <div class="flex items-start justify-between">
          <div>
            <h2 id="add-category-title" class="text-lg font-semibold text-[#352820]">Add category</h2>
            <p class="mt-1 text-xs text-[#907E70]">Create a clear home for every menu item.</p>
          </div>
          <button type="button" class="rounded p-1 text-[#9A8A7D] hover:bg-[#F6F1EC]" aria-label="Close" @click="open = false"><X :size="18" /></button>
        </div>

        <form class="mt-6 space-y-5" @submit.prevent="submit">
          <label class="block text-xs font-medium text-[#594638]">Category name
            <input v-model="form.name" class="mt-2 h-10 w-full rounded-md border border-[#E0D6CC] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>
          <label class="block text-xs font-medium text-[#594638]">Description
            <input v-model="form.description" class="mt-2 h-10 w-full rounded-md border border-[#E0D6CC] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>
          <label class="block text-xs font-medium text-[#594638]">Display order
            <input v-model.number="form.displayOrder" type="number" min="1" class="mt-2 h-10 w-28 rounded-md border border-[#E0D6CC] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>
          <div class="flex justify-end gap-3 border-t border-[#F0EBE5] pt-5">
            <button type="button" class="h-9 rounded-md border border-[#E4DBD2] px-4 text-xs text-[#594638] hover:bg-[#F8F5F1]" @click="open = false">Cancel</button>
            <button type="submit" class="h-9 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white hover:bg-[#352018]">Add category</button>
          </div>
        </form>
      </article>
    </div>
  </Teleport>
</template>