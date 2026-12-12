<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Check, CreditCard, QrCode, Wallet } from '@lucide/vue'
import {
  cartLines,
  formatCurrency,
  subtotal,
  tax,
  total,
} from '@/checkout/checkoutState'

type PaymentMethod = 'cash' | 'qr' | 'card'

const router = useRouter()
const paymentMethod = ref<PaymentMethod>('cash')
const cashInput = ref('20.00')
const keypadStarted = ref(false)
const message = ref('')
const paymentComplete = ref(false)

const receivedAmount = computed(() => Number.parseFloat(cashInput.value) || 0)
const changeDue = computed(() => Math.max(0, receivedAmount.value - total.value))
const itemCount = computed(() =>
  cartLines.value.reduce((sum, line) => sum + line.quantity, 0),
)
const canConfirm = computed(() =>
  paymentMethod.value !== 'cash' || receivedAmount.value >= total.value,
)

const paymentOptions = [
  { id: 'cash' as const, label: 'Cash', icon: Wallet },
  { id: 'qr' as const, label: 'QR payment', icon: QrCode },
  { id: 'card' as const, label: 'Card', icon: CreditCard },
]

const keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '⌫']

function setCashAmount(amount: number) {
  cashInput.value = amount.toFixed(2)
  keypadStarted.value = true
  message.value = ''
}

function pressKey(key: string) {
  if (key === '⌫') {
    cashInput.value = keypadStarted.value ? cashInput.value.slice(0, -1) : ''
  } else {
    cashInput.value = `${keypadStarted.value ? cashInput.value : ''}${key}`
  }
  keypadStarted.value = true
  message.value = ''
}

function confirmPayment() {
  if (!canConfirm.value) {
    message.value = 'Cash received must cover the total due.'
    return
  }

  paymentComplete.value = true
  message.value = 'Payment confirmed for this demo order.'
}

function backToCheckout() {
  router.push('/admin/checkout')
}
</script>

<template>
  <div class="mx-auto max-w-[1500px]">
    <div class="mb-5 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight text-[#3d2c24] sm:text-[28px]">
          Complete payment
        </h2>
        <p class="mt-1 text-sm text-[#927d6e]">
          Order #MR-1048 · {{ itemCount }} items · Takeaway
        </p>
      </div>
      <button
        type="button"
        class="flex items-center gap-2 rounded-lg border border-[#eadfd4] bg-white px-3 py-2 text-xs font-semibold text-[#6e5342] transition hover:bg-[#fbf5ef]"
        @click="backToCheckout"
      >
        <ArrowLeft :size="14" />
        Back to checkout
      </button>
    </div>

    <div class="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.5fr)_360px]">
      <section class="rounded-xl border border-[#eee4da] bg-white p-5 sm:p-6">
        <div>
          <h3 class="text-base font-semibold text-[#3d2c24]">Payment method</h3>
          <p class="mt-1 text-xs text-[#9b8879]">Choose how your customer would like to pay.</p>
        </div>

        <div class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            v-for="option in paymentOptions"
            :key="option.id"
            type="button"
            class="flex min-h-12 items-center gap-2 rounded-lg border px-3 py-3 text-left text-xs font-semibold transition"
            :class="paymentMethod === option.id
              ? 'border-[#4b2e22] bg-[#4b2e22] text-white'
              : 'border-[#eee4da] bg-[#f8f3ec] text-[#775d4c] hover:border-[#c7ae99]'"
            @click="paymentMethod = option.id; message = ''; paymentComplete = false"
          >
            <component :is="option.icon" :size="16" />
            {{ option.label }}
          </button>
        </div>

        <template v-if="paymentMethod === 'cash'">
          <div class="mt-5">
            <label for="cash-received" class="text-xs font-semibold text-[#584234]">
              Cash received
            </label>
            <div class="mt-2 flex h-12 items-center rounded-lg border border-[#eee4da] bg-[#fbf9f6] px-3">
              <span class="mr-2 text-lg font-semibold text-[#a18b79]">$</span>
              <input
                id="cash-received"
                v-model="cashInput"
                type="number"
                min="0"
                step="0.01"
                class="w-full bg-transparent text-lg font-semibold text-[#49382e] outline-none"
                @input="keypadStarted = true; message = ''"
              />
            </div>
          </div>

          <div class="mt-4">
            <p class="text-[11px] font-medium text-[#9b8879]">Exact amount</p>
            <div class="mt-2 grid grid-cols-3 gap-2">
              <button
                v-for="amount in [20, 50, 100]"
                :key="amount"
                type="button"
                class="rounded-lg border border-[#eee4da] bg-[#faf7f2] py-2.5 text-xs font-semibold text-[#735845] transition hover:border-[#c7ae99] hover:bg-[#f5ede4]"
                @click="setCashAmount(amount)"
              >
                {{ formatCurrency(amount) }}
              </button>
            </div>
          </div>

          <div class="mt-4">
            <p class="text-[11px] font-medium text-[#9b8879]">Quick cash</p>
            <div class="mt-2 grid grid-cols-3 gap-2">
              <button
                v-for="key in keypad"
                :key="key"
                type="button"
                class="grid h-10 place-items-center rounded-md bg-[#f8f4ef] text-xs font-semibold text-[#604a3a] transition hover:bg-[#eee3d7] active:scale-[0.98]"
                :aria-label="key === '⌫' ? 'Delete last digit' : `Enter ${key}`"
                @click="pressKey(key)"
              >
                {{ key }}
              </button>
            </div>
          </div>
        </template>

        <div
          v-else-if="paymentMethod === 'qr'"
          class="mt-5 flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed border-[#d9c8b7] bg-[#fbf9f6] p-6 text-center"
        >
          <QrCode :size="38" class="text-[#6b4c39]" />
          <p class="mt-3 text-sm font-semibold text-[#49382e]">QR payment selected</p>
          <p class="mt-1 max-w-xs text-xs leading-5 text-[#9b8879]">
            Payment processing will be connected when the payment API is available.
          </p>
        </div>

        <div
          v-else
          class="mt-5 flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed border-[#d9c8b7] bg-[#fbf9f6] p-6 text-center"
        >
          <CreditCard :size="38" class="text-[#6b4c39]" />
          <p class="mt-3 text-sm font-semibold text-[#49382e]">Card payment selected</p>
          <p class="mt-1 max-w-xs text-xs leading-5 text-[#9b8879]">
            Card processing will be connected when the payment API is available.
          </p>
        </div>

        <p
          v-if="message"
          class="mt-4 rounded-lg px-3 py-2 text-xs"
          :class="paymentComplete
            ? 'bg-[#eaf4ed] text-[#35704b]'
            : 'bg-[#fff3ed] text-[#9b4b32]'"
          role="status"
        >
          {{ message }}
        </p>
      </section>

      <aside class="rounded-xl border border-[#eee4da] bg-white p-5 shadow-sm">
        <h3 class="text-base font-semibold text-[#3d2c24]">Order summary</h3>
        <p class="mt-1 text-[10px] text-[#9b8879]">MR-1048 · June 18, 2025</p>

        <div class="mt-4 space-y-3 border-b border-[#eee4da] pb-4">
          <div
            v-for="line in cartLines"
            :key="line.product.id"
            class="flex justify-between gap-3 text-xs"
          >
            <span class="text-[#786455]">
              {{ line.quantity }} × {{ line.product.name }}
            </span>
            <span class="whitespace-nowrap font-medium text-[#49382e]">
              {{ formatCurrency(line.product.price * line.quantity) }}
            </span>
          </div>
          <p v-if="cartLines.length === 0" class="text-xs text-[#9b8879]">
            No items in this order.
          </p>
        </div>

        <div class="mt-4 space-y-3 text-xs">
          <div class="flex justify-between text-[#9b8879]">
            <span>Subtotal</span>
            <span class="font-medium text-[#57463b]">{{ formatCurrency(subtotal) }}</span>
          </div>
          <div class="flex justify-between text-[#9b8879]">
            <span>Tax (8%)</span>
            <span class="font-medium text-[#57463b]">{{ formatCurrency(tax) }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-[#eee4da] pt-3">
            <span class="text-sm font-semibold text-[#403128]">Total due</span>
            <span class="text-lg font-bold text-[#403128]">{{ formatCurrency(total) }}</span>
          </div>
        </div>

        <div
          v-if="paymentMethod === 'cash'"
          class="mt-4 rounded-lg bg-[#eaf4ed] p-3"
        >
          <p class="text-[10px] font-medium text-[#64836d]">Change to return</p>
          <p class="mt-1 text-lg font-bold text-[#35704b]">{{ formatCurrency(changeDue) }}</p>
        </div>

        <p class="mt-4 text-[10px] text-[#9b8879]">Cashier: Jamie Chen</p>
        <button
          type="button"
          class="mt-3 w-full rounded-lg bg-[#4b2e22] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#3d251d] disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!canConfirm || cartLines.length === 0 || paymentComplete"
          @click="confirmPayment"
        >
          <span class="inline-flex items-center justify-center gap-2">
            <Check v-if="paymentComplete" :size="15" />
            {{ paymentComplete ? 'Payment confirmed' : `Confirm payment · ${formatCurrency(total)}` }}
          </span>
        </button>
        <p class="mt-2 text-center text-[9px] text-[#a18b79]">
          Secure checkout · Transaction recorded locally
        </p>
      </aside>
    </div>
  </div>
</template>
