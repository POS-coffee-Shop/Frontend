<script setup lang="ts">
import { Plus, Search } from '@lucide/vue'
const users = [
  { name: 'admin1', email: 'admin@morningritual.com', role: 'Administrator', status: 'Active' },
  { name: 'Emma Wilson', email: 'emma@morningritual.com', role: 'Cashier', status: 'Active' },
  { name: 'Daniel Kim', email: 'daniel@morningritual.com', role: 'Barista', status: 'Active' },
]
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-center justify-between"><div><h2 class="text-xl font-semibold text-[#352820]">Team users</h2><p class="mt-1 text-sm text-[#907E70]">Manage staff access and roles.</p></div><button class="flex h-10 items-center gap-2 rounded-md bg-[#4B2E22] px-4 text-xs font-semibold text-white"><Plus :size="15" />Add user</button></div>
    <article class="rounded-lg border border-[#E7DED4] bg-white">
      <div class="flex items-center justify-between border-b border-[#F0EBE5] p-5"><h3 class="font-semibold text-[#352820]">All users</h3><label class="flex h-9 items-center gap-2 rounded-md border border-[#E4DBD2] px-3"><Search :size="15" class="text-[#9A8A7D]" /><input class="w-44 text-xs outline-none" placeholder="Search users" /></label></div>
      <table class="w-full text-left text-sm"><thead class="bg-[#FBF9F6] text-xs text-[#907E70]"><tr><th class="px-5 py-3">Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr></thead><tbody><tr v-for="user in users" :key="user.email" class="border-t border-[#F0EBE5] text-[#594638]"><td class="px-5 py-4 font-medium text-[#352820]">{{ user.name }}</td><td>{{ user.email }}</td><td>{{ user.role }}</td><td><span class="rounded-full bg-[#EEF3EA] px-2 py-1 text-xs text-[#58754F]">{{ user.status }}</span></td><td class="pr-5 text-right"><button class="text-xs font-medium text-[#80604F]">Edit</button></td></tr></tbody></table>
    </article>
  </section>
</template>
