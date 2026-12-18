<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Minus, Plus, Search, Trash2 } from '@lucide/vue'
import {
  addToCart,
  cartLines,
  changeQuantity,
  clearCart,
  formatCurrency,
  orderNote,
  products,
  subtotal,
  tax,
  total,
  type ProductCategory,
} from '@/checkout/checkoutState'

const router = useRouter()
const searchQuery = ref('')
const activeCategory = ref('All products')
const categories = ['All products', 'Coffee', 'Tea & matcha', 'Pastries']

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return products.filter((product) => {
    const matchesCategory =
      activeCategory.value === 'All products' ||
      product.category === (activeCategory.value as ProductCategory)
    const matchesSearch =
      !query ||
      `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(query)
    return matchesCategory && matchesSearch
  })
})

function quantityFor(productId: string) {
  return cartLines.value.find((line) => line.product.id === productId)?.quantity ?? 0
}

function goToPayment() {
  if (cartLines.value.length) {
    router.push('/admin/payment')
  }
}
</script>

<template>
  <div class="mx-auto max-w-[1500px]">
    <div class="mb-5">
      <h2 class="text-2xl font-semibold tracking-tight text-[#3d2c24] sm:text-[28px]">
        Let’s make something good.
      </h2>
      <p class="mt-1 text-sm text-[#927d6e]">
        Takeaway · Order #MR-1048 · Cashier: Jamie Chen
      </p>
    </div>

    <div class="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section class="min-w-0">
        <label class="relative block">
          <Search
            :size="18"
            class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a18c7c]"
          />
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search coffee, drinks or pastries..."
            aria-label="Search products"
            class="h-12 w-full rounded-lg border border-[#eee4da] bg-white pl-11 pr-4 text-sm text-[#45362e] outline-none transition placeholder:text-[#b4a395] focus:border-[#80594a]"
          />
        </label>

        <div class="my-4 flex gap-2 overflow-x-auto pb-1">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="shrink-0 rounded-lg px-4 py-2.5 text-xs font-semibold transition"
            :class="activeCategory === category
              ? 'bg-[#4b2e22] text-white'
              : 'border border-[#eee4da] bg-white text-[#775d4c] hover:bg-[#f8f2eb]'"
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
          <article
            v-for="product in filteredProducts"
            :key="product.id"
            class="overflow-hidden rounded-xl border border-[#eee4da] bg-white p-2 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div class="relative aspect-[1.55] overflow-hidden rounded-lg bg-[#eadbca]">
              <img
                :src="product.image"
                :alt="product.name"
                class="h-full w-full object-cover"
                loading="lazy"
              />
              <span
                v-if="quantityFor(product.id)"
                class="absolute left-2 top-2 rounded-full bg-[#4b2e22] px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                {{ quantityFor(product.id) }} in order
              </span>
            </div>

            <div class="flex items-end justify-between gap-2 px-1 pb-1 pt-3">
              <div class="min-w-0">
                <p class="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#a18a77]">
                  {{ product.category }}
                </p>
                <h3 class="mt-1 truncate text-sm font-semibold text-[#403128]">
                  {{ product.name }}
                </h3>
                <p class="mt-1 text-sm font-semibold text-[#604334]">
                  {{ formatCurrency(product.price) }}
                </p>
              </div>
              <button
                type="button"
                :aria-label="`Add ${product.name} to order`"
                class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#4b2e22] transition hover:bg-[#f4ece3]"
                @click="addToCart(product.id)"
              >
                <Plus :size="18" />
              </button>
            </div>
          </article>

          <div
            v-if="filteredProducts.length === 0"
            class="col-span-full rounded-xl border border-dashed border-[#d9c8b7] bg-white/70 p-8 text-center text-sm text-[#927d6e]"
          >
            No products match your search.
          </div>
        </div>
      </section>

      <aside class="rounded-xl border border-[#eee4da] bg-white p-5 shadow-sm">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="text-base font-semibold text-[#3d2c24]">Current order</h2>
            <p class="mt-1 text-xs text-[#9b8879]">Takeaway · Dine-in</p>
          </div>
          <span class="pt-1 text-[10px] font-medium text-[#9b8879]">#MR-1048</span>
        </div>

        <div class="mt-4 flex items-center justify-between rounded-lg bg-[#f7f1e9] px-3 py-2.5 text-xs">
          <span class="font-semibold text-[#584234]">Takeaway</span>
          <span class="text-[#9b8879]">Dine-in</span>
        </div>

        <div class="mt-2 max-h-[250px] divide-y divide-[#f1e9e1] overflow-y-auto">
          <div
            v-for="line in cartLines"
            :key="line.product.id"
            class="flex gap-3 py-3"
          >
            <img
              :src="line.product.image"
              :alt="line.product.name"
              class="h-12 w-14 rounded-md object-cover"
            />
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <p class="truncate text-xs font-semibold text-[#49382e]">
                    {{ line.product.name }}
                  </p>
                  <p class="mt-1 text-[10px] text-[#a08b7b]">
                    {{ line.product.description }}
                  </p>
                </div>
                <span class="whitespace-nowrap text-xs font-semibold text-[#49382e]">
                  {{ formatCurrency(line.product.price * line.quantity) }}
                </span>
              </div>
              <div class="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  :aria-label="`Remove one ${line.product.name}`"
                  class="grid h-6 w-6 place-items-center rounded border border-[#eadfd4] text-[#765b49] hover:bg-[#f7f1e9]"
                  @click="changeQuantity(line.product.id, -1)"
                >
                  <Minus :size="12" />
                </button>
                <span class="min-w-4 text-center text-[11px] font-medium">
                  {{ line.quantity }}
                </span>
                <button
                  type="button"
                  :aria-label="`Add one ${line.product.name}`"
                  class="grid h-6 w-6 place-items-center rounded border border-[#eadfd4] text-[#765b49] hover:bg-[#f7f1e9]"
                  @click="changeQuantity(line.product.id, 1)"
                >
                  <Plus :size="12" />
                </button>
              </div>
            </div>
          </div>

          <div
            v-if="cartLines.length === 0"
            class="py-8 text-center text-sm text-[#9b8879]"
          >
            Your order is empty. Add a drink or pastry to get started.
          </div>
        </div>

        <div class="border-t border-[#eee4da] pt-4">
          <label for="order-note" class="text-xs font-semibold text-[#584234]">
            Customize drink
          </label>
          <textarea
            id="order-note"
            v-model="orderNote"
            rows="2"
            placeholder="Add a note for the barista..."
            class="mt-2 w-full resize-none rounded-lg border border-[#eee4da] bg-[#fbf9f6] p-3 text-xs text-[#49382e] outline-none placeholder:text-[#b5a395] focus:border-[#80594a]"
          />
        </div>

        <div class="mt-3 space-y-2 border-t border-[#eee4da] pt-4 text-xs">
          <div class="flex justify-between text-[#9b8879]">
            <span>Subtotal</span>
            <span class="font-medium text-[#57463b]">{{ formatCurrency(subtotal) }}</span>
          </div>
          <div class="flex justify-between text-[#9b8879]">
            <span>Tax (8%)</span>
            <span class="font-medium text-[#57463b]">{{ formatCurrency(tax) }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-[#eee4da] pt-3">
            <span class="text-sm font-semibold text-[#403128]">Total</span>
            <span class="text-lg font-bold text-[#403128]">{{ formatCurrency(total) }}</span>
          </div>
        </div>

        <div class="mt-4 flex gap-2">
          <button
            type="button"
            class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#4b2e22] px-3 py-3 text-xs font-semibold text-white transition hover:bg-[#3d251d] disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="cartLines.length === 0"
            @click="goToPayment"
          >
            Charge {{ formatCurrency(total) }}
            <ArrowRight :size="15" />
          </button>
          <button
            type="button"
            aria-label="Clear order"
            class="grid h-11 w-11 place-items-center rounded-lg border border-[#eee4da] text-[#896f5d] transition hover:bg-[#fbf5ef] disabled:opacity-40"
            :disabled="cartLines.length === 0"
            @click="clearCart"
          >
            <Trash2 :size="16" />
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>
