<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { loginApi } from '@/services/authApi'
import AuthLayout from './AuthLayout.vue'

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const statusMessage = ref('')

async function handleSubmit() {
  errorMessage.value = ''
  statusMessage.value = ''

  const trimmedEmail = email.value.trim()
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errorMessage.value = 'Please enter a valid work email address.'
    return
  }

  if (!password.value) {
    errorMessage.value = 'Please enter your password.'
    return
  }

  isLoading.value = true
  try {
    const data = await loginApi({
      email: trimmedEmail,
      password: password.value,
    })
    const tokenStorage = rememberMe.value ? localStorage : sessionStorage
    tokenStorage.setItem('token', data.access_token)
    statusMessage.value = `Signed in as ${trimmedEmail}.`
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : 'Login failed.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <AuthLayout
    :headline-lines="['Good coffee.', 'Great days ahead.']"
    subtitle="From the first order to the final close, keep your coffee shop running smoothly."
    nav-prompt="New to Morning Ritual?"
    nav-link-text="Create an account"
    nav-link-to="/register"
  >
    <div class="flex flex-col gap-[8px] leading-[1.4]">
      <h2 class="font-semibold text-[#30251f] text-[30px]">Welcome back</h2>
      <p class="font-normal text-[#795548] text-[14px]">
        Log in to your Morning Ritual workspace.
      </p>
    </div>

    <form class="flex flex-col gap-[24px]" novalidate @submit.prevent="handleSubmit">
      <div class="flex flex-col gap-[18px]">
        <div class="flex flex-col gap-[8px]">
          <label
            for="login-email"
            class="font-medium text-[#30251f] text-[13px] leading-[1.4]"
          >
            Work email
          </label>
          <input
            id="login-email"
            v-model="email"
            type="email"
            autocomplete="email"
            placeholder="you@morningritual.co"
            class="bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] h-[48px] px-[14px] text-[14px] text-[#30251f] placeholder:text-[#795548] focus:outline-none focus:border-[#4b2e24] transition-colors"
          />
        </div>

        <div class="flex flex-col gap-[8px]">
          <label
            for="login-password"
            class="font-medium text-[#30251f] text-[13px] leading-[1.4]"
          >
            Password
          </label>
          <div
            class="bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] h-[48px] px-[14px] flex items-center gap-[12px] focus-within:border-[#4b2e24] transition-colors"
          >
            <input
              id="login-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="Enter your password"
              class="flex-1 min-w-0 bg-transparent text-[14px] text-[#30251f] placeholder:text-[#795548] focus:outline-none"
            />
            <button
              type="button"
              class="shrink-0 font-semibold text-[#4b2e24] text-[12px] leading-[1.4] cursor-pointer hover:underline"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-[12px]">
        <label class="flex items-center gap-[8px] cursor-pointer select-none">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="size-[16px] rounded-[4px] border border-[#a48b7c] accent-[#4b2e24] cursor-pointer"
          />
          <span class="font-normal text-[#795548] text-[12px] leading-[1.4]">
            Remember me
          </span>
        </label>

        <button
          type="button"
          class="font-semibold text-[#4b2e24] text-[12px] leading-[1.4] whitespace-nowrap cursor-pointer hover:underline"
          @click="statusMessage = 'Password reset instructions can be requested from your administrator.'"
        >
          Forgot password?
        </button>
      </div>

      <p
        v-if="errorMessage"
        role="alert"
        class="text-[13px] text-[#9b2c2c] bg-[#fef2f2] border border-[#fecaca] rounded-[8px] px-[12px] py-[10px]"
      >
        {{ errorMessage }}
      </p>

      <p
        v-else-if="statusMessage"
        role="status"
        class="text-[13px] text-[#4b2e24] bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] px-[12px] py-[10px]"
      >
        {{ statusMessage }}
      </p>

      <button
        type="submit"
        :disabled="isLoading"
        class="bg-[#4b2e24] hover:bg-[#3d251d] active:bg-[#301c16] disabled:opacity-60 disabled:cursor-not-allowed transition-colors h-[48px] w-full rounded-[8px] flex items-center justify-center font-semibold text-[14px] text-white cursor-pointer"
      >
        {{ isLoading ? 'Logging in...' : 'Log in' }}
      </button>
    </form>

    <div class="flex items-center justify-center gap-[6px] text-[12px] leading-[1.4] whitespace-nowrap">
      <span class="font-normal text-[#795548]">Don’t have an account?</span>
      <RouterLink
        to="/register"
        class="font-semibold text-[#4b2e24] hover:underline"
      >
        Create an account
      </RouterLink>
    </div>
  </AuthLayout>
</template>
