<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { registerApi } from '@/services/authApi'
import AuthLayout from './AuthLayout.vue'

const router = useRouter()
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const statusMessage = ref('')

async function handleSubmit() {
  errorMessage.value = ''
  statusMessage.value = ''

  if (!fullName.value.trim()) {
    errorMessage.value = 'Please enter your full name.'
    return
  }

  const trimmedEmail = email.value.trim()
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errorMessage.value = 'Please enter a valid work email address.'
    return
  }

  const hasValidPassword =
    password.value.length >= 8 &&
    /\d/.test(password.value) &&
    /[^A-Za-z0-9]/.test(password.value)

  if (!hasValidPassword) {
    errorMessage.value = 'Password must be at least 8 characters and include a number and symbol.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  isLoading.value = true
  try {
    await registerApi({
      name: fullName.value.trim(),
      email: trimmedEmail,
      password: password.value,
      password_confirmation: confirmPassword.value,
    })
    await router.push('/login')
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : 'Registration failed.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <AuthLayout
    :headline-lines="['A fresh start.', 'A better daily ritual.']"
    subtitle="Bring your day together with a workspace made for the way your coffee shop runs."
    nav-prompt="Already have an account?"
    nav-link-text="Log in"
    nav-link-to="/login"
  >
    <div class="flex flex-col gap-[8px] leading-[1.4]">
      <h2 class="font-semibold text-[#30251f] text-[30px]">Create your account</h2>
      <p class="font-normal text-[#795548] text-[14px]">
        Start your daily ritual with Morning Ritual.
      </p>
    </div>

    <form class="flex flex-col gap-[24px]" novalidate @submit.prevent="handleSubmit">
      <div class="flex flex-col gap-[18px]">
        <div class="flex flex-col gap-[8px]">
          <label
            for="register-name"
            class="font-medium text-[#30251f] text-[13px] leading-[1.4]"
          >
            Full name
          </label>
          <input
            id="register-name"
            v-model="fullName"
            type="text"
            autocomplete="name"
            placeholder="Enter your full name"
            class="bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] h-[48px] px-[14px] text-[14px] text-[#30251f] placeholder:text-[#795548] focus:outline-none focus:border-[#4b2e24] transition-colors"
          />
        </div>

        <div class="flex flex-col gap-[8px]">
          <label
            for="register-email"
            class="font-medium text-[#30251f] text-[13px] leading-[1.4]"
          >
            Work email
          </label>
          <input
            id="register-email"
            v-model="email"
            type="email"
            autocomplete="email"
            placeholder="you@morningritual.co"
            class="bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] h-[48px] px-[14px] text-[14px] text-[#30251f] placeholder:text-[#795548] focus:outline-none focus:border-[#4b2e24] transition-colors"
          />
        </div>

        <div class="flex flex-col gap-[8px]">
          <label
            for="register-password"
            class="font-medium text-[#30251f] text-[13px] leading-[1.4]"
          >
            Password
          </label>
          <div
            class="bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] h-[48px] px-[14px] flex items-center gap-[12px] focus-within:border-[#4b2e24] transition-colors"
          >
            <input
              id="register-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="new-password"
              placeholder="Create a password"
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

        <p class="font-normal text-[#795548] text-[11px] leading-[1.4]">
          Use at least 8 characters, including a number and symbol.
        </p>

        <div class="flex flex-col gap-[8px]">
          <label
            for="register-confirm-password"
            class="font-medium text-[#30251f] text-[13px] leading-[1.4]"
          >
            Confirm password
          </label>
          <div
            class="bg-[#faf8f5] border border-[#e8dccb] rounded-[8px] h-[48px] px-[14px] flex items-center gap-[12px] focus-within:border-[#4b2e24] transition-colors"
          >
            <input
              id="register-confirm-password"
              v-model="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              autocomplete="new-password"
              placeholder="Re-enter your password"
              class="flex-1 min-w-0 bg-transparent text-[14px] text-[#30251f] placeholder:text-[#795548] focus:outline-none"
            />
            <button
              type="button"
              class="shrink-0 font-semibold text-[#4b2e24] text-[12px] leading-[1.4] cursor-pointer hover:underline"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              {{ showConfirmPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>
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
        {{ isLoading ? 'Creating account...' : 'Create account' }}
      </button>
    </form>

    <div class="flex items-center justify-center gap-[6px] text-[12px] leading-[1.4] whitespace-nowrap">
      <span class="font-normal text-[#795548]">Already have an account?</span>
      <RouterLink
        to="/login"
        class="font-semibold text-[#4b2e24] hover:underline"
      >
        Log in
      </RouterLink>
    </div>
  </AuthLayout>
</template>
