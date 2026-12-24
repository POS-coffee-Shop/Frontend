
<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { Plus, Search, ArrowLeft, AlertTriangle, Upload } from '@lucide/vue'
import type { Product, ProductFormData } from './types/product'
import type { Category } from '../categories/types/category'
import { mockProducts } from './productService'
import { useCategories } from '../categories/hooks/useCategories'

interface BestSeller {
  productName: string
  totalOrders: number
}

// Best Seller data will come from the backend later
const bestSeller = ref<BestSeller | null>(null)

const products = ref<Product[]>([...mockProducts])

const searchQuery = ref('')
const categoryFilter = ref('All categories')
const statusFilter = ref('All statuses')

const { categories: sharedCategoriesRef } = useCategories()

const sharedCategoryNames = computed(() =>
  sharedCategoriesRef.value.map((c: Category) => c.name).sort()
)

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return products.value.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query)

    const matchesCategory =
      categoryFilter.value === 'All categories' ||
      product.category === categoryFilter.value

    const matchesStatus =
      statusFilter.value === 'All statuses' ||
      product.status === statusFilter.value

    return matchesSearch && matchesCategory && matchesStatus
  })
})

const totalProducts = computed(() => products.value.length)

const availableProducts = computed(() =>
  products.value.filter(p => p.status === 'Available').length
)

const menuCategoriesCount = computed(() => sharedCategoriesRef.value.length)

const showModal = ref(false)
const selectedProduct = ref<Product | null>(null)

const form = reactive<ProductFormData>({
  name: '',
  sku: '',
  category: 'Coffee',
  price: 0,
  status: 'Available',
  imageUrl: '',
  description: '',
})

const fileInput = ref<HTMLInputElement | null>(null)
const imageFile = ref<File | null>(null)
const imagePreview = ref<string | null>(null)
const isDragover = ref(false)

const showConfirm = ref(false)
const initialSnapshot = ref('')

const hasChanges = computed(() => {
  return JSON.stringify(form) !== initialSnapshot.value
})

watch(
  () => selectedProduct.value,
  (product) => {
    form.name = product?.name ?? ''
    form.sku = product?.sku ?? ''
    form.category = product?.category ?? 'Coffee'
    form.price = product?.price ?? 0
    form.status = product?.status ?? 'Available'
    form.imageUrl = product?.imageUrl ?? ''
    form.description = product?.description ?? ''

    imagePreview.value = product?.imageUrl ?? null
    imageFile.value = null

    initialSnapshot.value = JSON.stringify(form)
    showConfirm.value = false
  },
  { immediate: true },
)

function openCreateModal() {
  form.name = ''
  form.sku = ''
  form.category = 'Coffee'
  form.price = 0
  form.status = 'Available'
  form.imageUrl = ''
  form.description = ''

  imageFile.value = null
  imagePreview.value = null

  if (fileInput.value) fileInput.value.value = ''

  selectedProduct.value = null
  showModal.value = true
}

function openEditModal(product: Product) {
  selectedProduct.value = { ...product }
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  selectedProduct.value = null
}

function saveProduct() {
  if (selectedProduct.value) {
    const index = products.value.findIndex(
      p => p.id === selectedProduct.value!.id
    )

    if (index !== -1) {
      products.value[index] = {
        ...products.value[index],
        ...form,
      } as Product
    }
  } else {
    const newId = crypto.randomUUID()

    const product: Product = {
      id: newId,
      ...form,
    }

    products.value.unshift(product)
  }

  closeModal()
}

function confirmDelete(product: Product) {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${product.name}?`
  )

  if (!confirmed) return

  products.value = products.value.filter(
    p => p.id !== product.id
  )
}

function goBack() {
  if (hasChanges.value) {
    showConfirm.value = true
  } else {
    closeModal()
  }
}

function discardChanges() {
  showConfirm.value = false
  closeModal()
}

function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (file) handleFile(file)
}

function handleDrop(event: DragEvent) {
  const file = event.dataTransfer?.files?.[0]

  if (file) handleFile(file)
}

function handleFile(file: File) {
  if (!file.type.startsWith('image/')) return

  if (file.size > 5 * 1024 * 1024) {
    alert('File too large. Maximum size is 5MB.')
    return
  }

  if (imagePreview.value && imageFile.value) {
    URL.revokeObjectURL(imagePreview.value)
  }

  imageFile.value = file
  imagePreview.value = URL.createObjectURL(file)
  form.imageUrl = imagePreview.value
}

function removeImage() {
  if (imagePreview.value && imageFile.value) {
    URL.revokeObjectURL(imagePreview.value)
  }

  imageFile.value = null
  imagePreview.value = null
  form.imageUrl = ''

  if (fileInput.value) fileInput.value.value = ''
}

const formatPrice = (price: number) => `$${price.toFixed(2)}`
</script>

<template>
  <div class="min-h-screen bg-[#F5EFE6]">
    <!-- Page header row -->
    <section class="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight text-[#4A312A] sm:text-3xl">
          Craft your perfect menu
        </h2>
        <p class="mt-2 text-sm text-[#8F7D6F]">
          Keep your products, prices and availability up to date.
        </p>
      </div>

      <button
        class="flex items-center gap-2 rounded-lg bg-[#4A312A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#352018]"
        @click="openCreateModal"
      >
        <Plus :size="17" />
        Add product
      </button>
    </section>

    <!-- Stats overview -->
    <section class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Total products</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ totalProducts }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">
          Across {{ menuCategoriesCount }} categories
        </p>
      </div>

      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Available today</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ availableProducts }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">
          Ready for checkout
        </p>
      </div>

      <!-- Best Seller -->
      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Best seller</p>

        <p class="mt-3 text-2xl font-semibold text-[#352820]">
          {{ bestSeller?.productName ?? '—' }}
        </p>

        <p class="mt-2 text-xs text-[#9A897B]">
          {{
            bestSeller
              ? `${bestSeller.totalOrders} orders`
              : 'Sales data not available'
          }}
        </p>
      </div>

      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Menu categories</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ menuCategoriesCount }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">
          Coffee, tea, bakery &amp; more
        </p>
      </div>
    </section>

    <!-- Search & filter bar -->
    <section class="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex w-full items-center gap-3 rounded-lg border border-[#E9DFD4] bg-white px-4 py-3 lg:max-w-md">
        <Search :size="17" class="shrink-0 text-[#9A897B]" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search products or SKU..."
          class="w-full bg-transparent text-sm outline-none placeholder:text-[#9A897B]"
        />
      </div>

      <div class="flex flex-wrap gap-3">
        <select
          v-model="categoryFilter"
          class="rounded-lg border border-[#E9DFD4] bg-white px-4 py-3 text-sm text-[#4B2E22] outline-none"
        >
          <option>All categories</option>
          <option
            v-for="cat in sharedCategoryNames"
            :key="cat"
            :value="cat"
          >
            {{ cat }}
          </option>
        </select>

        <select
          v-model="statusFilter"
          class="rounded-lg border border-[#E9DFD4] bg-white px-4 py-3 text-sm text-[#4B2E22] outline-none"
        >
          <option>All statuses</option>
          <option>Available</option>
          <option>Unavailable</option>
        </select>
      </div>
    </section>

    <!-- Product grid -->
    <section class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="product in filteredProducts"
        :key="product.id"
        class="flex flex-col rounded-2xl border border-[#EEE5DC] bg-white p-4"
      >
        <div class="flex items-start gap-4">
          <div
            v-if="product.imageUrl"
            class="h-28 w-28 shrink-0"
          >
            <img
              :src="product.imageUrl"
              :alt="product.name"
              class="h-full w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>

          <div
            v-else
            class="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-xs text-[#9A897B]"
          >
            No image
          </div>

          <div class="flex-1 flex flex-col min-w-0">
            <h3 class="font-semibold text-[#352820] leading-tight">
              {{ product.name }}
            </h3>

            <p class="mt-1 text-xs text-[#8F7D6F]">
              {{ product.category }} · {{ product.sku }}
            </p>

            <p class="mt-2 text-sm font-semibold text-[#352820]">
              {{ formatPrice(product.price) }}
            </p>

            <span
              class="mt-1 inline-block w-fit inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium self-start"
              :class="
                product.status === 'Available'
                  ? 'bg-[#EAF3ED] text-[#438267]'
                  : 'bg-[#F1EBE5] text-[#8C6955]'
              "
            >
              {{ product.status }}
            </span>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between border-t border-[#F0E9E2] pt-3">
          <button
            type="button"
            class="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#80594A] hover:text-[#4A312A]"
            @click="openEditModal(product)"
          >
            Edit product
          </button>

          <button
            type="button"
            class="text-xs font-semibold text-[#B74735] hover:text-red-800"
            @click="confirmDelete(product)"
          >
            Delete
          </button>
        </div>
      </article>

      <article
        v-if="filteredProducts.length === 0"
        class="rounded-2xl border border-[#EEE5DC] bg-white p-12 text-center"
      >
        <p class="text-sm text-[#8F7D6F]">
          No products found. Try another search.
        </p>
      </article>
    </section>

    <!-- Add/Edit Product Modal -->
    <Transition name="slide-page" appear>
      <div
        v-if="showModal"
        class="fixed inset-0 z-[60] h-[100dvh] w-full overflow-y-auto bg-[#FAF8F5]"
      >
        <div class="min-h-full">
          <!-- Header -->
          <header
            class="sticky top-0 z-20 flex items-center justify-between border-b border-[#E9DFD4] bg-white px-4 py-4 sm:px-8"
          >
            <button
              type="button"
              class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#654737] transition hover:bg-[#F8F4EF]"
              @click="goBack"
            >
              <ArrowLeft :size="20" />
              <span>Back to Product Management</span>
            </button>

            <span class="hidden text-sm font-medium text-[#8F7D6F] sm:block">
              Coffee Shop POS
            </span>
          </header>

          <!-- Main content -->
          <main class="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
            <!-- Page title -->
            <div class="mb-8">
              <p class="mb-2 text-sm font-medium text-[#A17A61]">
                PRODUCT MANAGEMENT
              </p>

              <h1 class="text-2xl font-semibold text-[#352820] sm:text-3xl">
                {{ selectedProduct ? 'Edit product' : 'Add new product' }}
              </h1>

              <p class="mt-2 text-sm text-[#8F7D6F]">
                {{
                  selectedProduct
                    ? 'Update the product details below.'
                    : 'Create a new product for your menu.'
                }}
              </p>
            </div>

            <!-- Form card -->
            <section class="rounded-2xl border border-[#EEE5DC] bg-white p-5 shadow-sm sm:p-8">
              <div class="mb-7 border-b border-[#F0E9E2] pb-5">
                <h2 class="font-semibold text-[#352820]">
                  Product information
                </h2>

                <p class="mt-1 text-sm text-[#8F7D6F]">
                  Enter the product details and menu availability.
                </p>
              </div>

              <form class="space-y-6" @submit.prevent="saveProduct">
                <!-- Product name -->
                <div>
                  <label class="mb-2 block text-sm font-medium text-[#594638]">
                    Product name
                  </label>

                  <input
                    v-model="form.name"
                    type="text"
                    required
                    placeholder="Enter product name"
                    class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                  />
                </div>

                <!-- SKU -->
                <div>
                  <label class="mb-2 block text-sm font-medium text-[#594638]">
                    SKU
                  </label>

                  <input
                    v-model="form.sku"
                    type="text"
                    required
                    placeholder="e.g. COF-002"
                    class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                  />
                </div>

                <!-- Category & Availability -->
                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label class="mb-2 block text-sm font-medium text-[#594638]">
                      Category
                    </label>

                    <select
                      v-model="form.category"
                      class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                    >
                      <option
                        v-for="cat in sharedCategoryNames"
                        :key="cat"
                        :value="cat"
                      >
                        {{ cat }}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label class="mb-2 block text-sm font-medium text-[#594638]">
                      Availability
                    </label>

                    <select
                      v-model="form.status"
                      class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                    >
                      <option>Available</option>
                      <option>Unavailable</option>
                    </select>
                  </div>
                </div>

                <!-- Price -->
                <div>
                  <label class="mb-2 block text-sm font-medium text-[#594638]">
                    Price
                  </label>

                  <div class="relative">
                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[#8F7D6F]">$</span>

                    <input
                      v-model.number="form.price"
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      placeholder="0.00"
                      class="w-full pl-8 pr-4 rounded-lg border border-[#E5D9CE] bg-white text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                    />
                  </div>
                </div>

                <!-- Description -->
                <div>
                  <label class="mb-2 block text-sm font-medium text-[#594638]">
                    Description
                  </label>

                  <textarea
                    v-model="form.description"
                    rows="3"
                    placeholder="Write a short description of this product..."
                    class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                  />
                </div>

                <!-- Product image upload -->
                <div>
                  <label class="mb-2 block text-sm font-medium text-[#352820]">
                    Product image
                  </label>

                  <!-- Image preview -->
                  <div
                    v-if="imagePreview"
                    class="flex items-center gap-4 mb-3"
                  >
                    <img
                      :src="imagePreview"
                      :alt="form.name"
                      class="w-24 h-24 rounded-xl object-cover border border-[#E9DFD4]"
                    />

                    <div class="flex-1 min-w-0">
                      <p class="text-sm text-[#352820] truncate">
                        {{ imageFile?.name || 'Product image' }}
                      </p>

                      <p class="text-xs text-[#8F7D6F]">
                        PNG, JPG, or WEBP (max 5MB)
                      </p>
                    </div>

                    <button
                      type="button"
                      class="text-xs font-semibold text-[#B74735] hover:text-red-800 transition-colors"
                      @click="removeImage"
                    >
                      Remove image
                    </button>
                  </div>

                  <!-- Upload dropzone -->
                  <div
                    v-else
                    class="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#E9DFD4] bg-[#FAF6F0]/50 px-6 py-8 text-center cursor-pointer hover:border-[#4A312A]/40 hover:bg-[#FAF6F0] transition-all duration-200"
                    @dragover.prevent="isDragover = true"
                    @dragleave.prevent="isDragover = false"
                    @drop.prevent="handleDrop"
                  >
                    <input
                      ref="fileInput"
                      type="file"
                      accept="image/*"
                      class="hidden"
                      @change="handleFileSelect"
                    />

                    <div class="flex items-center justify-center rounded-full bg-[#4A312A]/10 p-3">
                      <button
                        type="button"
                        class="text-[#4A312A] hover:text-[#654737] transition-colors"
                        @click="fileInput?.click()"
                      >
                        <Upload :size="24" />
                      </button>
                    </div>

                    <h4 class="text-sm font-semibold text-[#352820]">
                      Upload a product image
                    </h4>

                    <p class="text-xs text-[#8F7D6F]">
                      Drag and drop or browse files
                    </p>

                    <p class="text-[10px] text-[#9A897B] mt-0.5">
                      PNG, JPG, or WEBP (max 5MB)
                    </p>
                  </div>
                </div>

                <!-- Form buttons -->
                <div class="flex flex-col-reverse gap-3 border-t border-[#F0E9E2] pt-6 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    class="rounded-lg border border-[#E5D9CE] px-6 py-3 text-sm font-medium text-[#654737] transition hover:bg-[#F8F4EF]"
                    @click="goBack"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    class="rounded-lg bg-[#4B2E22] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#654737]"
                  >
                    {{ selectedProduct ? 'Save changes' : 'Create product' }}
                  </button>
                </div>
              </form>
            </section>
          </main>

          <!-- Unsaved changes confirmation -->
          <Transition name="fade">
            <div
              v-if="showConfirm"
              class="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4"
              @click.self="showConfirm = false"
            >
              <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
                <div class="mb-5 flex size-12 items-center justify-center rounded-full bg-[#F8F0E8] text-[#9A6847]">
                  <AlertTriangle :size="24" />
                </div>

                <h2 class="text-xl font-semibold text-[#352820]">
                  Discard changes?
                </h2>

                <p class="mt-3 text-sm leading-6 text-[#8F7D6F]">
                  You have unsaved changes. Are you sure you want to leave this page?
                  Your changes will not be saved.
                </p>

                <div class="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    class="rounded-lg border border-[#E5D9CE] px-5 py-3 text-sm font-medium text-[#654737] hover:bg-[#F8F4EF]"
                    @click="showConfirm = false"
                  >
                    Keep editing
                  </button>

                  <button
                    type="button"
                    class="rounded-lg bg-[#B74735] px-5 py-3 text-sm font-semibold text-white hover:bg-[#963A2C]"
                    @click="discardChanges"
                  >
                    Discard changes
                  </button>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.slide-page-enter-active,
.slide-page-leave-active {
  transition: transform 0.35s ease;
}

.slide-page-enter-from {
  transform: translateX(100%);
}

.slide-page-leave-to {
  transform: translateX(100%);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
