<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Minus, Plus } from '@lucide/vue'
import { inventoryItems } from '../inventoryData'

const route = useRoute()
const router = useRouter()

const item = computed(() => inventoryItems.value.find((row) => row.id === Number(route.params.id)))
const action = ref<'add' | 'remove'>('add')
const quantity = ref(1)

function submit() {
  if (!item.value) return

  const amount = Math.max(1, quantity.value)
  item.value.quantity = action.value === 'add'
    ? item.value.quantity + amount
    : Math.max(0, item.value.quantity - amount)

  void router.push('/admin/inventory')
}
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold text-[#352820]">Update stock</h2>

    <section class="mt-6 overflow-hidden rounded-lg border border-[#E7DED4] bg-white">
      <form v-if="item" class="mx-auto my-8 w-[calc(100%-4rem)] max-w-155 rounded-lg border border-[#EBE3DA] p-6" @submit.prevent="submit">
        <h3 class="text-base font-semibold text-[#352820]">{{ item.name }}</h3>
        <p class="mt-1 text-xs text-[#907E70]">Adjust the available quantity for this inventory item.</p>

        <div class="mt-5 space-y-5">
          <label class="block text-xs font-medium text-[#594638]">
            Inventory item
            <input :value="item.name" readonly class="mt-2 h-11 w-full rounded-md border border-[#DFD5CA] bg-[#FBF9F6] px-3 text-sm text-[#352820] outline-none" />
          </label>

          <div>
            <p class="text-xs font-medium text-[#594638]">Action</p>
            <div class="mt-2 grid grid-cols-2 gap-2">
              <button type="button" class="flex h-11 items-center justify-center gap-2 rounded-md border text-xs font-semibold" :class="action === 'add' ? 'border-[#80604F] bg-[#F7F2ED] text-[#4B2E22]' : 'border-[#E0D6CC] text-[#907E70]'" @click="action = 'add'">
                <Plus :size="15" />
                Add stock
              </button>
              <button type="button" class="flex h-11 items-center justify-center gap-2 rounded-md border text-xs font-semibold" :class="action === 'remove' ? 'border-[#80604F] bg-[#F7F2ED] text-[#4B2E22]' : 'border-[#E0D6CC] text-[#907E70]'" @click="action = 'remove'">
                <Minus :size="15" />
                Remove stock
              </button>
            </div>
          </div>

          <label class="block text-xs font-medium text-[#594638]">
            Quantity
            <input v-model.number="quantity" type="number" min="1" required class="mt-2 h-11 w-full rounded-md border border-[#DFD5CA] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
          </label>

          <div class="rounded-md bg-[#FBF9F6] px-4 py-3 text-xs text-[#907E70]">
            Current stock:
            <span class="font-semibold text-[#352820]">{{ item.quantity }} {{ item.unit }}</span>
          </div>
        </div>

        <div class="mt-8 flex justify-end gap-3">
          <button type="button" class="h-10 rounded-md border border-[#E4DBD2] px-4 text-xs text-[#594638] hover:bg-[#F8F5F1]" @click="router.push('/admin/inventory')">
            Cancel
          </button>
          <button type="submit" class="h-10 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white hover:bg-[#352018]">
            Save update
          </button>
        </div>
      </form>

      <p v-else class="p-8 text-sm text-[#907E70]">Inventory item not found.</p>
    </section>
  </div>
</template>
