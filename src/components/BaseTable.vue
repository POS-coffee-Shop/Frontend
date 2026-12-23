
<script setup lang="ts">
defineProps<{
  columns: { key: string; label: string }[]
  data: any[]
  emptyMessage?: string
}>()

defineEmits<{
  edit: [item: any]
  delete: [item: any]
}>()
</script>

<template>
  <div class="w-full overflow-x-auto">
    <table class="w-full min-w-[850px] text-left">
      <!-- Table header -->
      <thead class="bg-[#FAF8F5]">
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            class="whitespace-nowrap px-5 py-4 text-[11px] font-semibold uppercase tracking-wide text-[#8F7D6F]"
          >
            {{ column.label }}
          </th>

          <th class="whitespace-nowrap px-5 py-4 text-[11px] font-semibold uppercase tracking-wide text-[#8F7D6F]">
            Actions
          </th>
        </tr>
      </thead>

      <!-- Table body -->
      <tbody>
        <tr
          v-for="item in data"
          :key="item.id"
          class="border-b border-[#EEE5DC] last:border-0 hover:bg-[#FCFAF7]"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            class="whitespace-nowrap px-5 py-5 align-middle text-sm"
          >
            <!-- Status -->
            <span
              v-if="column.key === 'status'"
              class="inline-flex rounded-md px-3 py-1.5 text-xs font-medium"
              :class="item.status === 'Active'
                ? 'bg-[#EAF3ED] text-[#438267]'
                : 'bg-[#F1EBE5] text-[#8C6955]'"
            >
              {{ item.status }}
            </span>

            <!-- Other columns -->
            <span
              v-else
              :class="column.key === 'name'
                ? 'font-medium text-[#352820]'
                : 'text-[#8F7D6F]'"
            >
              {{ item[column.key] }}
            </span>
          </td>

          <!-- Actions -->
          <td class="whitespace-nowrap px-5 py-5 align-middle">
            <div class="flex items-center gap-4">
              <button
                class="text-xs font-semibold text-[#80594A] hover:text-[#4B2E22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80594A]"
                @click="$emit('edit', item)"
              >
                Edit
              </button>

              <button
                class="text-xs font-semibold text-[#B74735] hover:text-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B74735]"
                @click="$emit('delete', item)"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>

        <!-- Empty state -->
        <tr v-if="data.length === 0">
          <td
            :colspan="columns.length + 1"
            class="px-5 py-12 text-center text-sm text-[#8F7D6F]"
          >
            {{ emptyMessage || 'No data found.' }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
