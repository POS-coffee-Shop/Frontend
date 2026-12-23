<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { inventoryItems } from '../inventoryData'

const router = useRouter()

const supplier = ref('Green Bean Supply Co.')
const purchaseReference = ref('PO-2025-048')
const receivedDate = ref('May 18, 2025')
const receivedBy = ref('Alex Morgan')

const items = ref([
  { name: 'Espresso blend beans', current: 2.5, addQty: 10, unit: 'kg', cost: 18 },
  { name: 'Whole milk', current: 8, addQty: 20, unit: 'L', cost: 2.4 },
  { name: 'Oat milk', current: 4, addQty: 12, unit: 'L', cost: 3.2 },
])

const receivingNotes = ref('Morning delivery. All items checked and received in good condition.')

const totalCost = computed(() =>
  items.value.reduce((total, item) => total + item.addQty * item.cost, 0),
)

function formatMoney(value: number) {
  return `$${value.toFixed(2)}`
}

function removeItem(index: number) {
  items.value.splice(index, 1)
}

function addInventoryItem() {
  items.value.push({ name: 'Vanilla syrup', current: 6, addQty: 2, unit: 'L', cost: 5.8 })
}

function confirmRestock() {
  for (const restockItem of items.value) {
    const inventoryItem = inventoryItems.value.find((item) => item.name === restockItem.name)
    if (inventoryItem) inventoryItem.quantity += restockItem.addQty
  }
  void router.push('/admin/inventory')
}
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 class="text-xl font-semibold text-[#352820]">Restock Inventory</h2>
        <p class="mt-1 text-xs text-[#A09286]">Receive a delivery and keep every ingredient ready for service.</p>
      </div>
      <button
        type="button"
        class="inline-flex h-10 items-center gap-2 text-xs font-semibold text-[#80604F] hover:text-[#4B2E22]"
        @click="router.push('/admin/inventory')"
      >
        <span aria-hidden="true">←</span>
        Back to inventory
      </button>
    </div>

    <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div class="space-y-5">
        <article class="rounded-lg border border-[#E8DFD5] bg-white p-5">
          <h3 class="text-sm font-semibold text-[#382A20]">Delivery details</h3>
          <p class="mt-1 text-xs text-[#A09286]">Record your supplier and purchase reference.</p>

          <div class="mt-5 grid gap-4 sm:grid-cols-2">
            <label class="text-xs font-medium text-[#594638]">
              Supplier
              <select v-model="supplier" class="mt-2 h-11 w-full rounded-md border border-[#E5DACF] bg-white px-3 text-sm text-[#594638] outline-none focus:border-[#80604F]">
                <option>Green Bean Supply Co.</option>
                <option>Morning Dairy Distributor</option>
                <option>Kitchen Paper &amp; Supplies</option>
              </select>
            </label>
            <label class="text-xs font-medium text-[#594638]">
              Purchase reference
              <input v-model="purchaseReference" class="mt-2 h-11 w-full rounded-md border border-[#E5DACF] px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]" />
            </label>
          </div>
        </article>

        <article class="overflow-hidden rounded-lg border border-[#E8DFD5] bg-white">
          <div class="px-5 py-4">
            <h3 class="text-sm font-semibold text-[#382A20]">Items to restock</h3>
            <p class="mt-1 text-xs text-[#A09286]">Confirm quantities and unit costs before receiving.</p>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full min-w-[620px] text-left text-xs">
              <thead class="text-[10px] font-semibold uppercase tracking-wide text-[#A09286]">
                <tr>
                  <th class="px-5 py-3">Item</th>
                  <th class="px-3 py-3">Current</th>
                  <th class="px-3 py-3">Add qty</th>
                  <th class="px-3 py-3">Unit cost</th>
                  <th class="px-3 py-3">Subtotal</th>
                  <th class="px-5 py-3"></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in items" :key="item.name" class="border-t border-[#F0EBE5] text-[#594638]">
                  <td class="px-5 py-4 font-medium text-[#352820]">{{ item.name }}</td>
                  <td class="px-3 py-4">{{ item.current.toFixed(item.unit === 'kg' || item.unit === 'L' ? 2 : 0) }} {{ item.unit }}</td>
                  <td class="px-3 py-3">
                    <input v-model.number="item.addQty" type="number" min="0" step="0.1" class="h-9 w-24 rounded-md border border-[#E5DACF] px-2 text-xs text-[#352820] outline-none focus:border-[#80604F]" />
                  </td>
                  <td class="px-3 py-4">{{ formatMoney(item.cost) }}</td>
                  <td class="px-3 py-4 font-medium text-[#352820]">{{ formatMoney(item.addQty * item.cost) }}</td>
                  <td class="px-5 py-4 text-right">
                    <button type="button" class="text-[#A64A36] hover:text-[#7D3527]" @click="removeItem(index)">Remove</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="border-t border-[#F0EBE5] px-5 py-4">
            <button type="button" class="text-xs font-semibold text-[#80604F] hover:text-[#4B2E22]" @click="addInventoryItem">+ Add inventory item</button>
          </div>
        </article>
      </div>

      <aside class="space-y-5">
        <article class="rounded-lg border border-[#E8DFD5] bg-white p-5">
          <h3 class="text-sm font-semibold text-[#382A20]">Delivery summary</h3>
          <p class="mt-1 text-xs text-[#A09286]">Purchase order · {{ purchaseReference }}</p>

          <dl class="mt-5 space-y-4 text-xs">
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Supplier</dt><dd class="text-right font-medium text-[#594638]">{{ supplier }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Received date</dt><dd class="font-medium text-[#594638]">{{ receivedDate }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Received by</dt><dd class="font-medium text-[#594638]">{{ receivedBy }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-[#A09286]">Items to receive</dt><dd class="font-medium text-[#594638]">{{ items.length }} ingredients</dd></div>
          </dl>

          <div class="mt-5 flex items-end justify-between border-t border-[#EEE7DF] pt-5">
            <p class="text-xs font-medium text-[#594638]">Total purchase cost</p>
            <p class="text-xl font-semibold text-[#352820]">{{ formatMoney(totalCost) }}</p>
          </div>
          <p class="mt-2 text-[11px] text-[#A09286]">Stock levels update when you confirm receipt.</p>
        </article>

        <article class="rounded-lg border border-[#E8DFD5] bg-white p-5">
          <h3 class="text-sm font-semibold text-[#382A20]">Receiving notes</h3>
          <textarea v-model="receivingNotes" rows="4" class="mt-3 w-full resize-none rounded-md border border-[#E5DACF] px-3 py-3 text-xs leading-5 text-[#594638] outline-none focus:border-[#80604F]"></textarea>
        </article>
      </aside>
    </div>

    <div class="flex flex-col-reverse gap-3 border-t border-[#EEE7DF] pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-[11px] text-[#A09286]">Inventory changes are saved to your stock history.</p>
      <div class="flex justify-end gap-3">
        <button type="button" class="h-10 rounded-md border border-[#E5DACF] bg-white px-5 text-xs font-medium text-[#594638]" @click="router.push('/admin/inventory')">Cancel</button>
        <button type="button" class="h-10 rounded-md bg-[#5A3528] px-5 text-xs font-semibold text-white shadow-sm hover:bg-[#45271E]" @click="confirmRestock">Confirm restock</button>
      </div>
    </div>
  </section>
</template>
