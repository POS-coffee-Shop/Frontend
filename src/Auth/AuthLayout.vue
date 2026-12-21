<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface Props {
  headlineLines: [string, string]
  subtitle: string
  navPrompt: string
  navLinkText: string
  navLinkTo: string
}

defineProps<Props>()

const features = [
  { number: '01', label: 'A smoother checkout' },
  { number: '02', label: 'Inventory, kept in order' },
  { number: '03', label: 'A clear view of every sale' },
]
</script>

<template>
  <div class="min-h-screen w-full bg-[#f5efe6] flex flex-col lg:flex-row">
    <!-- Brand story panel -->
    <aside
      class="bg-[#4b2e24] text-white flex flex-col justify-between px-8 py-10 lg:px-[56px] lg:pt-[56px] lg:pb-[48px] lg:w-[560px] lg:shrink-0 lg:rounded-tr-[15px] lg:rounded-br-[15px] shadow-[8px_4px_12px_3px_rgba(0,0,0,0.25)]"
    >
      <div class="flex flex-col gap-[2px] leading-[1.4]">
        <p class="font-bold text-[26px] text-white">MORNING</p>
        <p class="font-medium text-[#e8dccb] text-[11px] tracking-[1.4px] whitespace-pre-wrap">
          RITUAL  /  COFFEE CO.
        </p>
      </div>

      <div class="flex flex-col gap-[28px] my-10 lg:my-0">
        <p class="font-semibold text-[#e8dccb] text-[11px] tracking-[1.6px] leading-[1.4]">
          YOUR DAILY WORKSPACE
        </p>

        <h1 class="font-semibold text-[34px] sm:text-[44px] leading-[1.4] text-white">
          <span class="block">{{ headlineLines[0] }}</span>
          <span class="block">{{ headlineLines[1] }}</span>
        </h1>

        <p class="font-normal text-[#e8dccb] text-[16px] leading-[1.4]">
          {{ subtitle }}
        </p>

        <ul class="flex flex-col gap-[16px] pt-[12px] font-medium leading-[1.4]">
          <li
            v-for="item in features"
            :key="item.number"
            class="flex items-start gap-[16px]"
          >
            <span class="shrink-0 text-[#e8dccb] text-[11px] w-[24px]">
              {{ item.number }}
            </span>
            <span class="flex-1 text-[14px] text-white">
              {{ item.label }}
            </span>
          </li>
        </ul>
      </div>

      <p class="font-normal text-[#e8dccb] text-[12px] leading-[1.4]">
        Morning Ritual · Point of sale
      </p>
    </aside>

    <!-- Authentication area -->
    <main
      class="flex-1 flex flex-col items-center justify-between px-6 py-8 lg:px-[80px] lg:pt-[40px] lg:pb-[32px] min-w-0"
    >
      <nav
        aria-label="Account navigation"
        class="flex items-center justify-end gap-[8px] w-full text-[13px] leading-[1.4] whitespace-nowrap"
      >
        <span class="font-normal text-[#795548]">{{ navPrompt }}</span>
        <RouterLink
          :to="navLinkTo"
          class="font-semibold text-[#4b2e24] hover:underline focus:outline-none focus-visible:underline"
        >
          {{ navLinkText }}
        </RouterLink>
      </nav>

      <section
        class="bg-white rounded-[16px] p-6 sm:p-[36px] w-full max-w-[520px] flex flex-col gap-[24px] my-6"
      >
        <slot />
      </section>

      <footer
        class="flex items-start justify-center gap-[8px] w-full text-[12px] leading-[1.4] whitespace-nowrap"
      >
        <span class="font-normal text-[#795548]">Need a hand?</span>
        <a
          href="mailto:help@morningritual.co"
          class="font-medium text-[#4b2e24] hover:underline"
        >
          help@morningritual.co
        </a>
      </footer>
    </main>
  </div>
</template>
