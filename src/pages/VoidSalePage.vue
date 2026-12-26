<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AlertTriangle, ArrowLeft } from '@lucide/vue'

const route = useRoute()
const router = useRouter()
const reason = ref('')
const otherReason = ref('')

function cancel() {
  void router.push(`/admin/sales/${route.params.id}`)
}

function confirmVoid() {
  if (!reason.value) return
  void router.push('/admin/sales')
}
</script>

<template>
  <section>
    <div class="mb-5 flex items-center gap-3">
      <button type="button" class="grid h-9 w-9 place-items-center rounded-md border border-[#E5DACF] bg-white text-[#594638]" aria-label="Back to order" @click="cancel">
        <ArrowLeft :size="16" />
      </button>
      <div>
        <h2 class="text-xl font-semibold text-[#352820]">Void sale</h2>
        <p class="mt-1 text-xs text-[#A09286]">Order #{{ route.params.id }}</p>
      </div>
    </div>

    <div class="grid min-h-[520px] place-items-center rounded-lg border border-[#E8DFD5] bg-[#F8F5F0] p-4">
      <form class="w-full max-w-md rounded-lg border border-[#E8DFD5] bg-white p-6 shadow-sm" @submit.prevent="confirmVoid">
        <div class="flex items-start gap-4">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FBEAE6] text-[#A64A36]"><AlertTriangle :size="20" /></span>
          <div>
            <h3 class="text-base font-semibold text-[#352820]">Void this sale?</h3>
            <p class="mt-1 text-xs leading-5 text-[#907E70]">This action cannot be undone. The sale will be removed from today's revenue and marked as voided.</p>
          </div>
        </div>

        <div class="my-5 rounded-md border border-[#EEE7DF] bg-[#FBF9F6] px-4 py-3">
          <div class="flex items-center justify-between text-xs"><span class="text-[#907E70]">Order</span><strong class="text-[#352820]">#{{ route.params.id }}</strong></div>
          <div class="mt-2 flex items-center justify-between text-xs"><span class="text-[#907E70]">Amount</span><strong class="text-[#352820]">$16.80</strong></div>
          <div class="mt-2 flex items-center justify-between text-xs"><span class="text-[#907E70]">Customer</span><strong class="text-[#352820]">Sophia Lee</strong></div>
        </div>

        <label class="block text-xs font-medium text-[#594638]">
          Reason for void
          <select v-model="reason" required class="mt-2 h-11 w-full rounded-md border border-[#DFD5CA] bg-white px-3 text-sm text-[#352820] outline-none focus:border-[#80604F]">
            <option value="" disabled>Select a reason</option>
            <option>Incorrect order</option>
            <option>Customer cancellation</option>
            <option>Duplicate payment</option>
            <option>Manager correction</option>
            <option>Other</option>
          </select>
        </label>

        <label v-if="reason === 'Other'" class="mt-4 block text-xs font-medium text-[#594638]">
          Additional details
          <textarea v-model="otherReason" required rows="3" class="mt-2 w-full resize-none rounded-md border border-[#DFD5CA] px-3 py-2 text-sm text-[#352820] outline-none focus:border-[#80604F]" placeholder="Describe the reason" />
        </label>

        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="h-10 rounded-md border border-[#E4DBD2] px-4 text-xs font-semibold text-[#594638]" @click="cancel">Cancel</button>
          <button type="submit" class="h-10 rounded-md bg-[#A64A36] px-4 text-xs font-semibold text-white hover:bg-[#8D3F2E]">Confirm void</button>
        </div>
      </form>
    </div>
  </section>
</template>
