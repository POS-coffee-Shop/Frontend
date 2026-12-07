
<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'
import { ArrowLeft, AlertTriangle } from 'lucide-vue-next'

import type { User, UserFormData } from './userService'

const props = defineProps<{
  user: User | null
}>()

const emit = defineEmits<{
  save: [data: UserFormData]
  close: []
}>()

const form = reactive<UserFormData>({
  name: '',
  email: '',
  role: 'Cashier',
  status: 'Active',
})

const showConfirm = ref(false)
const initialSnapshot = ref('')

const hasChanges = computed(() => {
  return JSON.stringify(form) !== initialSnapshot.value
})

// Load user data when opening or changing users
watch(
  () => props.user,
  (user) => {
    form.name = user?.name ?? ''
    form.email = user?.email ?? ''
    form.role = user?.role ?? 'Cashier'
    form.status = user?.status ?? 'Active'

    initialSnapshot.value = JSON.stringify(form)
    showConfirm.value = false
  },
  { immediate: true },
)

// Back button
function goBack() {
  if (hasChanges.value) {
    showConfirm.value = true
  } else {
    emit('close')
  }
}

// Discard changes
function discardChanges() {
  showConfirm.value = false
  emit('close')
}

// Save user
function submitForm() {
  emit('save', { ...form })
}
</script>

<template>
  <Transition name="slide-page" appear>
    <div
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
            <span>Back to User Management</span>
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
              USER MANAGEMENT
            </p>

            <h1 class="text-2xl font-semibold text-[#352820] sm:text-3xl">
              {{ props.user ? 'Edit employee' : 'Add new employee' }}
            </h1>

            <p class="mt-2 text-sm text-[#8F7D6F]">
              {{
                props.user
                  ? 'Update the employee account information below.'
                  : 'Create a new employee account for your coffee shop.'
              }}
            </p>
          </div>

          <!-- Form card -->
          <section class="rounded-2xl border border-[#EEE5DC] bg-white p-5 shadow-sm sm:p-8">

            <div class="mb-7 border-b border-[#F0E9E2] pb-5">
              <h2 class="font-semibold text-[#352820]">
                Employee information
              </h2>

              <p class="mt-1 text-sm text-[#8F7D6F]">
                Enter the employee details and account permissions.
              </p>
            </div>

            <form class="space-y-6" @submit.prevent="submitForm">

              <!-- Employee name -->
              <div>
                <label class="mb-2 block text-sm font-medium text-[#594638]">
                  Employee name
                </label>

                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Enter employee name"
                  class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                />
              </div>

              <!-- Email -->
              <div>
                <label class="mb-2 block text-sm font-medium text-[#594638]">
                  Email address
                </label>

                <input
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  class="w-full rounded-lg border border-[#E5D9CE] px-4 py-3 text-sm outline-none transition focus:border-[#80594A] focus:ring-2 focus:ring-[#80594A]/10"
                />
              </div>

              <!-- Role and Status -->
              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label class="mb-2 block text-sm font-medium text-[#594638]">
                    Role
                  </label>

                  <select
                    v-model="form.role"
                    class="w-full rounded-lg border border-[#E5D9CE] bg-white px-4 py-3 text-sm outline-none focus:border-[#80594A]"
                  >
                    <option>Administrator</option>
                    <option>Manager</option>
                    <option>Cashier</option>
                  </select>
                </div>

                <div>
                  <label class="mb-2 block text-sm font-medium text-[#594638]">
                    Status
                  </label>

                  <select
                    v-model="form.status"
                    class="w-full rounded-lg border border-[#E5D9CE] bg-white px-4 py-3 text-sm outline-none focus:border-[#80594A]"
                  >
                    <option>Active</option>
                    <option>Disabled</option>
                  </select>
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
                  {{ props.user ? 'Save changes' : 'Create user' }}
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
            <div
              class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            >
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
