
<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'

import {
  Plus,
  Search,
} from 'lucide-vue-next'

import BaseTable from '../components/BaseTable.vue'
import UserForm from './UserForm.vue'

import {
  getUsers,
  type User,
  type UserFormData,
} from './userService'

// Users from backend API
const users = ref<User[]>([])

// Loading and error states
const isLoading = ref(false)
const errorMessage = ref('')

// Table columns
const columns = [
  { key: 'name', label: 'EMPLOYEE' },
  { key: 'email', label: 'EMAIL ADDRESS' },
  { key: 'role', label: 'ROLE' },
  { key: 'status', label: 'STATUS' },
  { key: 'lastActive', label: 'LAST ACTIVE' },
]

// Search and filters
const searchQuery = ref('')
const roleFilter = ref('All roles')
const statusFilter = ref('All statuses')

// Form
const showForm = ref(false)
const selectedUser = ref<User | null>(null)

// Summary cards
const totalUsers = computed(() => users.value.length)

const activeUsers = computed(() =>
  users.value.filter(user => user.status === 'Active').length
)

const managerCount = computed(() =>
  users.value.filter(user => user.role === 'Manager').length
)

const cashierCount = computed(() =>
  users.value.filter(user => user.role === 'Cashier').length
)

// Search and filter
const filteredUsers = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return users.value.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)

    const matchesRole =
      roleFilter.value === 'All roles' ||
      user.role === roleFilter.value

    const matchesStatus =
      statusFilter.value === 'All statuses' ||
      user.status === statusFilter.value

    return matchesSearch && matchesRole && matchesStatus
  })
})

// GET: Load users from backend
async function loadUsers() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    users.value = await getUsers()
  } catch (error) {
    console.error('Error fetching users:', error)
    errorMessage.value = 'Unable to load users. Please try again.'
  } finally {
    isLoading.value = false
  }
}

// Automatically fetch users when page opens
onMounted(() => {
  loadUsers()
})

// Open create form
function openCreateForm() {
  selectedUser.value = null
  showForm.value = true
}

// Open edit form
function openEditForm(user: User) {
  selectedUser.value = { ...user }
  showForm.value = true
}

// Save user (temporary local behavior, not API yet)
function saveUser(data: UserFormData) {
  if (selectedUser.value) {
    const index = users.value.findIndex(
      user => user.id === selectedUser.value?.id
    )

    if (index !== -1) {
      users.value[index] = {
        ...selectedUser.value,
        ...data,
      }
    }
  } else {
    const newId = Math.max(
      0,
      ...users.value.map(user => user.id)
    ) + 1

    users.value.unshift({
      id: newId,
      ...data,
      lastActive: 'Just now',
    })
  }

  closeForm()
}

// Delete user (temporary local behavior, not API yet)
function deleteUser(user: User) {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${user.name}?`
  )

  if (!confirmed) return

  users.value = users.value.filter(
    item => item.id !== user.id
  )
}

// Close form
function closeForm() {
  showForm.value = false
  selectedUser.value = null
}
</script>

<template>
  <div>
    <!-- Page heading -->
    <section class="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight text-[#352820] sm:text-3xl">
          Your team, in one place
        </h2>
        <p class="mt-2 text-sm text-[#8F7D6F]">
          Manage staff access, permissions and account status.
        </p>
      </div>

      <button
        class="flex items-center gap-2 rounded-lg bg-[#4B2E22] px-5 py-3 text-sm font-semibold text-white hover:bg-[#654737]"
        @click="openCreateForm"
      >
        <Plus :size="17" />
        Add user
      </button>
    </section>

    <!-- Summary cards -->
    <section class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Total employees</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ totalUsers }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">All team members</p>
      </div>

      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Active accounts</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ activeUsers }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">Ready to serve</p>
      </div>

      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Managers</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ managerCount }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">Management access</p>
      </div>

      <div class="rounded-xl bg-white p-5">
        <p class="text-sm text-[#8F7D6F]">Cashiers</p>
        <p class="mt-3 text-3xl font-semibold text-[#352820]">
          {{ cashierCount }}
        </p>
        <p class="mt-2 text-xs text-[#438267]">POS and order access</p>
      </div>
    </section>

    <!-- Search and filters -->
    <section class="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex w-full items-center gap-3 rounded-lg border border-[#E9DFD4] bg-white px-4 py-3 lg:max-w-md">
        <Search :size="17" class="shrink-0 text-[#9A897B]" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search name or email..."
          class="w-full bg-transparent text-sm outline-none placeholder:text-[#9A897B]"
        />
      </div>

      <div class="flex flex-wrap gap-3">
        <select
          v-model="roleFilter"
          class="rounded-lg border border-[#E9DFD4] bg-white px-4 py-3 text-sm text-[#4B2E22] outline-none"
        >
          <option>All roles</option>
          <option>Administrator</option>
          <option>Manager</option>
          <option>Cashier</option>
        </select>

        <select
          v-model="statusFilter"
          class="rounded-lg border border-[#E9DFD4] bg-white px-4 py-3 text-sm text-[#4B2E22] outline-none"
        >
          <option>All statuses</option>
          <option>Active</option>
          <option>Disabled</option>
        </select>
      </div>
    </section>

    <!-- User table -->
    <section class="overflow-hidden rounded-xl bg-white">
      <div class="border-b border-[#F0E9E2] px-6 py-5">
        <h3 class="font-semibold text-[#352820]">Team members</h3>
        <p class="mt-1 text-xs text-[#8F7D6F]">
          View and manage your team members.
        </p>
      </div>

      <p
        v-if="isLoading"
        class="p-5 text-sm text-[#8F7D6F]"
      >
        Loading users...
      </p>

      <div
        v-else-if="errorMessage"
        class="p-5 text-sm text-red-600"
      >
        {{ errorMessage }}
        <button
          class="ml-2 font-semibold underline"
          @click="loadUsers"
        >
          Retry
        </button>
      </div>

      <BaseTable
        v-else
        :columns="columns"
        :data="filteredUsers"
        empty-message="No users found. Try another search."
        @edit="openEditForm"
        @delete="deleteUser"
      />

      <div class="border-t border-[#F0E9E2] px-5 py-4">
        <p class="text-xs text-[#8F7D6F]">
          Showing {{ filteredUsers.length }} of {{ totalUsers }} employees
        </p>
      </div>
    </section>

    <!-- Create/Edit form -->
    <UserForm
      v-if="showForm"
      :user="selectedUser"
      @save="saveUser"
      @close="closeForm"
    />
  </div>
</template>
