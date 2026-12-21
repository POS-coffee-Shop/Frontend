<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { CircleCheck, Plus, X } from '@lucide/vue'
import { useRoute, useRouter } from 'vue-router'
import CategoryStatsRow from './components/stats/CategoryStatsRow.vue'
import MenuCategoriesTable from './components/table/MenuCategoriesTable.vue'
import { useCategories } from './hooks/useCategories'
import type { Category } from './types/category'

const { categories, totalItems } = useCategories()
const router = useRouter()
const route = useRoute()
const alertMessage = ref(typeof route.query.success === 'string' ? route.query.success : '')
let alertTimer: ReturnType<typeof setTimeout> | undefined

function showAlert(message: string) {
  alertMessage.value = message
  if (alertTimer) clearTimeout(alertTimer)
  alertTimer = setTimeout(() => {
    alertMessage.value = ''
  }, 3200)
}

if (typeof route.query.success === 'string') {
  showAlert(route.query.success)
}

onBeforeUnmount(() => {
  if (alertTimer) clearTimeout(alertTimer)
})

function editCategory(category: Category) {
  void router.push(`/categories/${category.id}/edit`)
}

function removeCategory(category: Category) {
  void router.push(`/categories/${category.id}/delete`)
}
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-start justify-between gap-4">
      <div>
        <h2 class="text-xl font-semibold text-[#352820]">A well-organized menu</h2>
        <p class="mt-2 text-xs text-[#907E70]">Group your products so every order is easy to find.</p>
      </div>
      <button type="button" class="inline-flex h-10 items-center gap-2 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white shadow-sm hover:bg-[#352018]" @click="router.push('/categories/add')">
        <Plus :size="15" />
        Add category
      </button>
    </div>

    <CategoryStatsRow :category-count="categories.length" :item-count="totalItems" most-popular="Coffee" />

    <article class="rounded-lg border border-[#E7DED4] bg-white px-6 py-6">
      <h3 class="mb-5 text-sm font-semibold text-[#4B3A30]">Menu categories</h3>
      <MenuCategoriesTable :categories="categories" @edit="editCategory" @delete="removeCategory" />
      <p class="mt-5 border-t border-[#F0EBE5] pt-5 text-[11px] text-[#A2978B]">
        Tip: categorize snacks in the order on the POS checkout screen.
      </p>
    </article>

    <Transition name="alert">
      <div
        v-if="alertMessage"
        class="fixed bottom-6 right-6 z-100 flex min-w-72 items-center gap-3 rounded-lg border border-[#D7CABC] bg-white px-4 py-3 text-sm text-[#594638] shadow-lg"
        role="status"
        aria-live="polite"
      >
        <CircleCheck :size="20" class="shrink-0 text-[#58754F]" />
        <span class="flex-1">{{ alertMessage }}</span>
        <button type="button" class="rounded p-1 text-[#9A8A7D] hover:bg-[#F6F1EC]" aria-label="Dismiss notification" @click="alertMessage = ''">
          <X :size="16" />
        </button>
      </div>
    </Transition>
  </section>
</template>