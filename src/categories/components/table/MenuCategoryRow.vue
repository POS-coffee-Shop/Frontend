<script setup lang="ts">
import type { Category } from '../../types/category'

defineProps<{ category: Category }>()
const emit = defineEmits<{ edit: [category: Category]; delete: [category: Category] }>()
</script>

<template>
  <tr class="border-t border-[#F0EBE5] text-[#51443B]">
    <td class="py-4 pr-5 font-semibold text-[#4B3A30]">{{ category.name }}</td>
    <td class="max-w-md py-4 pr-5 text-xs">{{ category.description }}</td>
    <td class="py-4 pr-5 text-xs">{{ category.itemCount }} products</td>
    <td class="py-4 pr-5">
      <span class="inline-flex rounded-full px-3 py-1 text-[11px] font-medium" :class="category.status === 'Visible' ? 'bg-[#ECF3EB] text-[#58754F]' : 'bg-[#EFE9E2] text-[#806B5B]'">
        {{ category.status }}
      </span>
    </td>
    <td class="py-4">
      <div class="flex items-center gap-5">
        <button type="button" class="text-xs font-medium text-[#72513F] hover:text-[#4B2E22]" @click="emit('edit', category)">Edit</button>
        <button type="button" class="text-xs font-medium text-[#A66A50] hover:text-[#803F2C]" @click="emit('delete', category)">Delete</button>
      </div>
    </td>
  </tr>
</template>