<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import type { Category } from '../types/category'
import { useCategories } from '../hooks/useCategories'

const router = useRouter()
const { addCategory } = useCategories()
const form = reactive({
  name: 'Seasonal specials',
  description: 'Limited-time drinks and seasonal favorites.',
  displayOrder: 7,
  status: 'Visible' as Category['status'],
})

function submit() {
  addCategory({
    name: form.name.trim(),
    description: form.description.trim(),
    displayOrder: form.displayOrder,
    status: form.status,
  })
  void router.push({ path: '/categories', query: { success: `${form.name} was added successfully.` } })
}
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold text-[#352820]">Add new category</h2>

    <section class="mt-6 overflow-hidden rounded-lg border border-[#E7DED4] bg-white">
      <form class="mx-auto my-8 w-[calc(100%-4rem)] max-w-155 rounded-lg border border-[#EBE3DA] p-6" @submit.prevent="submit">
        <h3 class="text-base font-semibold text-[#352820]">Add category</h3>
        <p class="mt-1 text-xs text-[#907E70]">Create a clear home for every menu item.</p>

        <div class="mt-5 space-y-5">
          <label class="block text-xs font-medium text-[#594638]">
            Category name
            <input v-model="form.name" required class="mt-2 h-11 w-full rounded-md border border-[#DFD5CA] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>

          <label class="block text-xs font-medium text-[#594638]">
            Description
            <input v-model="form.description" required class="mt-2 h-11 w-full rounded-md border border-[#DFD5CA] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>

          <label class="block text-xs font-medium text-[#594638]">
            Display order
            <input v-model.number="form.displayOrder" type="number" min="1" required class="mt-2 h-11 w-32 rounded-md border border-[#DFD5CA] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>
        </div>

        <div class="mt-8 flex justify-end gap-3">
          <button type="button" class="h-10 rounded-md border border-[#E4DBD2] px-4 text-xs text-[#594638] hover:bg-[#F8F5F1]" @click="router.push('/categories')">
            Cancel
          </button>
          <button type="submit" class="h-10 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white hover:bg-[#352018]">
            Add category
          </button>
        </div>
      </form>
    </section>
  </div>
</template>
