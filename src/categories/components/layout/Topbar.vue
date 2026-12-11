<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <header class="topbar">
    <div class="topbar-title">Category Management</div>
    <div class="topbar-tools">
      <label class="search-box">
        <span aria-hidden="true">⌕</span>
        <input
          :value="modelValue"
          type="search"
          placeholder="Search anything..."
          aria-label="Search categories"
          @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        />
        <kbd>⌘ K</kbd>
      </label>
      <button class="icon-button notification-button" aria-label="Notifications">♧</button>
      <button class="profile-button" aria-label="Alex Morgan, Administrator">
        <span class="avatar">AM</span>
        <span class="profile-copy"><strong>Alex Morgan</strong><small>Administrator⌄</small></span>
      </button>
    </div>
  </header>
</template>