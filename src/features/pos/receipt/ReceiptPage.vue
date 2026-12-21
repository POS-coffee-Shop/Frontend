<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Check, Mail, Printer } from '@lucide/vue'
import { cartLines, formatCurrency, subtotal, tax, total } from '@/features/pos/posState'

const router = useRouter()
const receiptStatus = ref('')
const itemCount = computed(() => cartLines.value.reduce((sum, line) => sum + line.quantity, 0))

function printReceipt() {
  window.print()
  receiptStatus.value = 'Receipt sent to the printer.'
}

function emailReceipt() {
  receiptStatus.value = 'Demo email receipt prepared.'
}
</script>

<template>
  <div class="mx-auto max-w-3xl">
    <div class="mb-5 flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight text-[#3d2c24]">Payment complete</h2>
        <p class="mt-1 text-sm text-[#927d6e]">Order #MR-1048 · {{ itemCount }} items</p>
      </div>
      <button type="button" class="flex items-center gap-2 rounded-lg border border-[#eadfd4] bg-white px-3 py-2 text-xs font-semibold text-[#6e5342] hover:bg-[#fbf5ef]" @click="router.push('/admin/checkout')">
        <ArrowLeft :size="14" /> New order
      </button>
    </div>

    <div class="overflow-hidden rounded-xl border border-[#eee4da] bg-white shadow-sm">
      <div class="border-b border-[#eee4da] px-6 py-5 text-center">
        <div class="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#eaf4ed] text-[#35704b]">
          <Check :size="20" />
        </div>
        <h3 class="mt-3 text-base font-semibold text-[#3d2c24]">MORNING / RITUAL</h3>
        <p class="mt-1 text-xs text-[#9b8879]">Receipt #MR-1048 · Takeaway</p>
      </div>

      <div class="px-6 py-5">
        <div class="divide-y divide-[#f1e9e1]">
          <div v-for="line in cartLines" :key="line.product.id" class="flex justify-between gap-4 py-3 text-sm">
            <div>
              <p class="font-semibold text-[#49382e]">{{ line.quantity }} × {{ line.product.name }}</p>
              <p class="mt-1 text-xs text-[#9b8879]">{{ line.product.description }}</p>
            </div>
            <span class="font-semibold text-[#49382e]">{{ formatCurrency(line.product.price * line.quantity) }}</span>
          </div>
        </div>

        <div class="mt-4 space-y-2 border-t border-[#eee4da] pt-4 text-sm">
          <div class="flex justify-between text-[#9b8879]"><span>Subtotal</span><span>{{ formatCurrency(subtotal) }}</span></div>
          <div class="flex justify-between text-[#9b8879]"><span>Tax (8%)</span><span>{{ formatCurrency(tax) }}</span></div>
          <div class="flex justify-between border-t border-[#eee4da] pt-3 text-base font-bold text-[#403128]">
            <span>Total</span><span>{{ formatCurrency(total) }}</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 border-t border-[#eee4da] bg-[#fbf9f6] p-4">
        <button type="button" class="flex items-center justify-center gap-2 rounded-lg border border-[#eadfd4] bg-white px-3 py-3 text-xs font-semibold text-[#6e5342] hover:bg-[#f8f3ec]" @click="printReceipt">
          <Printer :size="15" /> Print receipt
        </button>
        <button type="button" class="flex items-center justify-center gap-2 rounded-lg bg-[#4b2e22] px-3 py-3 text-xs font-semibold text-white hover:bg-[#3d251d]" @click="emailReceipt">
          <Mail :size="15" /> Email receipt
        </button>
      </div>
    </div>
    <p v-if="receiptStatus" class="mt-3 text-center text-xs text-[#35704b]" role="status">{{ receiptStatus }}</p>
  </div>
</template>
