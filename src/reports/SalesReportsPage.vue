<script setup lang="ts">
import { computed, ref } from 'vue'
import { Download } from '@lucide/vue'

type ReportView = 'Daily' | 'Weekly' | 'Monthly'

interface ReportMetric {
  label: string
  value: string
  detail: string
}

interface RevenueBar {
  label: string
  tick: string
  height: number
}

interface ReportData {
  period: string
  chartCaption: string
  axisLabels: string[]
  metrics: ReportMetric[]
  revenueBars: RevenueBar[]
  paymentMethods: { name: string; percent: number; amount: string }[]
  bestSellingProducts: { rank: string; name: string; sold: string; revenue: string }[]
  salesCategories: { name: string; percent: number }[]
}

const reportViews: ReportView[] = ['Daily', 'Weekly', 'Monthly']
const selectedView = ref<ReportView>('Monthly')
const reports: Record<ReportView, ReportData> = {
  Daily: {
    period: 'June 18, 2025',
    chartCaption: 'Hourly revenue · June 18, 2025',
    axisLabels: ['$240', '$160', '$80', '$0'],
    metrics: [
      { label: 'Total revenue', value: '$1,842.50', detail: '↑ 8.6% vs. yesterday' },
      { label: 'Orders', value: '226', detail: '↑ 6.1% vs. yesterday' },
      { label: 'Average order value', value: '$8.15', detail: '↑ 2.4% vs. yesterday' },
      { label: 'Gross profit', value: '$1,234.48', detail: '67.0% profit margin' },
    ],
    revenueBars: [
      { label: '8 AM', tick: '08', height: 30 },
      { label: '9 AM', tick: '', height: 46 },
      { label: '10 AM', tick: '10', height: 58 },
      { label: '11 AM', tick: '', height: 72 },
      { label: '12 PM', tick: '12', height: 88 },
      { label: '1 PM', tick: '', height: 68 },
      { label: '2 PM', tick: '14', height: 76 },
      { label: '3 PM', tick: '', height: 52 },
      { label: '4 PM', tick: '16', height: 64 },
      { label: '5 PM', tick: '', height: 82 },
      { label: '6 PM', tick: '18', height: 100 },
      { label: '7 PM', tick: '', height: 73 },
    ],
    paymentMethods: [
      { name: 'Card', percent: 48, amount: '$884.40' },
      { name: 'QR Payment', percent: 32, amount: '$589.60' },
      { name: 'Cash', percent: 20, amount: '$368.50' },
    ],
    bestSellingProducts: [
      { rank: '01', name: 'Iced Latte', sold: '49', revenue: '$269.50' },
      { rank: '02', name: 'Cappuccino', sold: '38', revenue: '$180.50' },
      { rank: '03', name: 'Butter Croissant', sold: '26', revenue: '$91.00' },
    ],
    salesCategories: [
      { name: 'Coffee', percent: 70 },
      { name: 'Pastries', percent: 18 },
      { name: 'Tea & others', percent: 12 },
    ],
  },
  Weekly: {
    period: 'June 12 – 18, 2025',
    chartCaption: 'Daily revenue · June 12–18, 2025',
    axisLabels: ['$1.8k', '$1.2k', '$600', '$0'],
    metrics: [
      { label: 'Total revenue', value: '$9,842.75', detail: '↑ 12.4% vs. last week' },
      { label: 'Orders', value: '1,204', detail: '↑ 9.8% vs. last week' },
      { label: 'Average order value', value: '$8.18', detail: '↑ 2.3% vs. last week' },
      { label: 'Gross profit', value: '$6,594.64', detail: '67.0% profit margin' },
    ],
    revenueBars: [
      { label: 'Thursday', tick: 'Thu', height: 48 },
      { label: 'Friday', tick: 'Fri', height: 65 },
      { label: 'Saturday', tick: 'Sat', height: 88 },
      { label: 'Sunday', tick: 'Sun', height: 72 },
      { label: 'Monday', tick: 'Mon', height: 57 },
      { label: 'Tuesday', tick: 'Tue', height: 76 },
      { label: 'Wednesday', tick: 'Wed', height: 100 },
    ],
    paymentMethods: [
      { name: 'Card', percent: 48, amount: '$4,724.52' },
      { name: 'QR Payment', percent: 32, amount: '$3,149.68' },
      { name: 'Cash', percent: 20, amount: '$1,968.55' },
    ],
    bestSellingProducts: [
      { rank: '01', name: 'Iced Latte', sold: '311', revenue: '$1,710.50' },
      { rank: '02', name: 'Cappuccino', sold: '214', revenue: '$1,016.50' },
      { rank: '03', name: 'Butter Croissant', sold: '173', revenue: '$605.50' },
    ],
    salesCategories: [
      { name: 'Coffee', percent: 66 },
      { name: 'Pastries', percent: 22 },
      { name: 'Tea & others', percent: 12 },
    ],
  },
  Monthly: {
    period: 'June 1 – 18, 2025',
    chartCaption: 'Daily revenue · June 2025 to date',
    axisLabels: ['$1.8k', '$1.2k', '$600', '$0'],
    metrics: [
      { label: 'Total revenue', value: '$28,426.00', detail: '↑ 18.6% vs. May' },
      { label: 'Orders', value: '3,452', detail: '↑ 14.2% vs. May' },
      { label: 'Average order value', value: '$8.23', detail: '↑ 3.9% vs. May' },
      { label: 'Gross profit', value: '$19,045.42', detail: '67.0% profit margin' },
    ],
    revenueBars: [
      { label: 'June 01', tick: '01', height: 41 },
      { label: 'June 03', tick: '', height: 56 },
      { label: 'June 05', tick: '05', height: 46 },
      { label: 'June 07', tick: '', height: 62 },
      { label: 'June 09', tick: '09', height: 54 },
      { label: 'June 11', tick: '', height: 69 },
      { label: 'June 13', tick: '13', height: 78 },
      { label: 'June 15', tick: '', height: 56 },
      { label: 'June 17', tick: '17', height: 72 },
      { label: 'June 19', tick: '', height: 65 },
      { label: 'June 21', tick: '21', height: 84 },
      { label: 'June 23', tick: '', height: 78 },
      { label: 'June 25', tick: '25', height: 87 },
      { label: 'June 27', tick: '', height: 100 },
      { label: 'June 29', tick: '29', height: 84 },
    ],
    paymentMethods: [
      { name: 'Card', percent: 48, amount: '$13,644.48' },
      { name: 'QR Payment', percent: 32, amount: '$9,096.32' },
      { name: 'Cash', percent: 20, amount: '$5,685.20' },
    ],
    bestSellingProducts: [
      { rank: '01', name: 'Iced Latte', sold: '824', revenue: '$4,532.00' },
      { rank: '02', name: 'Cappuccino', sold: '612', revenue: '$2,907.00' },
      { rank: '03', name: 'Butter Croissant', sold: '486', revenue: '$1,701.00' },
    ],
    salesCategories: [
      { name: 'Coffee', percent: 68 },
      { name: 'Pastries', percent: 20 },
      { name: 'Tea & others', percent: 12 },
    ],
  },
}

const activeReport = computed(() => reports[selectedView.value])

function exportReport() {
  const rows = [
    [`${selectedView.value} sales report`, activeReport.value.period],
    ['Metric', 'Value'],
    ...activeReport.value.metrics.map(({ label, value }) => [label, value]),
    [],
    ['Payment method', 'Share', 'Revenue'],
    ...activeReport.value.paymentMethods.map(({ name, percent, amount }) => [name, `${percent}%`, amount]),
    [],
    ['Best-selling product', 'Sold', 'Revenue'],
    ...activeReport.value.bestSellingProducts.map(({ name, sold, revenue }) => [name, sold, revenue]),
  ]
  const csv = rows
    .map((row) => row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\r\n')
  const file = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'sales-report.csv'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}
</script>

<template>
  <section class="min-w-0 space-y-5">
    <div class="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight text-[#352820] sm:text-[28px]">
          Know what’s brewing
        </h2>
        <p class="mt-1 text-sm text-[#907E70]">
          A clear view of sales, product performance, and revenue trends.
        </p>
        <div class="mt-4 inline-flex rounded-lg bg-[#E9DDCE] p-1" aria-label="Report interval">
          <button
            v-for="view in reportViews"
            :key="view"
            type="button"
            class="min-w-[78px] rounded-md px-3 py-2 text-xs font-medium transition"
            :class="selectedView === view
              ? 'bg-white text-[#4B2E22] shadow-sm'
              : 'text-[#806B5B] hover:text-[#4B2E22]'"
            :aria-pressed="selectedView === view"
            @click="selectedView = view"
          >
            {{ view }}
          </button>
        </div>
      </div>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-end xl:flex-col xl:items-end">
        <button
          type="button"
          class="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#4B2E22] px-4 text-xs font-semibold text-white transition hover:bg-[#352018]"
          @click="exportReport"
        >
          <Download :size="15" />
          Export report
        </button>
        <label class="flex flex-col gap-1 text-[11px] font-medium text-[#806B5B]">
          Reporting period
          <select
            v-model="selectedView"
            class="h-10 min-w-[220px] rounded-lg border border-[#E9E0D8] bg-white px-3 text-xs text-[#57463B] outline-none focus:border-[#80594A]"
          >
            <option v-for="view in reportViews" :key="view" :value="view">
              {{ reports[view].period }}
            </option>
          </select>
        </label>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
      <article
        v-for="metric in activeReport.metrics"
        :key="metric.label"
        class="rounded-xl border border-[#F0E9E2] bg-white px-4 py-4"
      >
        <p class="text-xs text-[#907E70]">{{ metric.label }}</p>
        <p class="mt-2 text-2xl font-semibold tracking-tight text-[#352820]">{{ metric.value }}</p>
        <p class="mt-1 text-[10px] text-[#56806A]">
          {{ metric.detail }}
        </p>
      </article>
    </div>

    <div class="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.9fr)]">
      <article class="rounded-xl border border-[#F0E9E2] bg-white p-4 sm:p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="text-sm font-semibold text-[#3D2C24]">Revenue overview</h3>
            <p class="mt-1 text-[11px] text-[#9B8879]">{{ activeReport.chartCaption }}</p>
          </div>
          <span class="inline-flex items-center gap-2 text-[10px] text-[#8B6758]">
            <span class="h-2 w-2 rounded-full bg-[#80594A]" />
            Revenue
          </span>
        </div>

        <div class="mt-5 grid grid-cols-[36px_minmax(0,1fr)] gap-2">
          <div class="flex h-32 flex-col justify-between pb-4 text-[9px] text-[#A18F80]">
            <span v-for="label in activeReport.axisLabels" :key="label">{{ label }}</span>
          </div>
          <div>
            <div class="relative h-32">
              <div class="absolute inset-0 flex flex-col justify-between pb-4">
                <div class="border-t border-[#F1EAE4]" />
                <div class="border-t border-[#F1EAE4]" />
                <div class="border-t border-[#F1EAE4]" />
                <div class="border-t border-[#E7DED4]" />
              </div>
              <div class="relative flex h-full items-end justify-between gap-1 px-1 pb-4">
                <div
                  v-for="bar in activeReport.revenueBars"
                  :key="bar.label"
                  class="flex h-full min-w-0 flex-1 items-end"
                  :aria-label="`${bar.label} revenue`"
                >
                  <div
                    class="w-full rounded-t-[3px] bg-[#80594A] transition-colors hover:bg-[#4B2E22]"
                    :style="{ height: `${bar.height}%` }"
                    role="img"
                    :aria-label="`${bar.height}% of chart scale`"
                  />
                </div>
              </div>
            </div>
            <div
              class="grid px-1 text-center text-[8px] text-[#A18F80]"
              :style="{ gridTemplateColumns: `repeat(${activeReport.revenueBars.length}, minmax(0, 1fr))` }"
            >
              <span v-for="bar in activeReport.revenueBars" :key="bar.label">
                {{ bar.tick }}
              </span>
            </div>
          </div>
        </div>
      </article>

      <article class="rounded-xl border border-[#F0E9E2] bg-white p-4 sm:p-5">
        <h3 class="text-sm font-semibold text-[#3D2C24]">Payment methods</h3>
        <p class="mt-1 text-[11px] text-[#9B8879]">Sales share by tender type</p>
        <div class="mt-5 space-y-5">
          <div v-for="method in activeReport.paymentMethods" :key="method.name">
            <div class="flex items-center justify-between gap-3 text-[10px]">
              <span class="font-medium text-[#57463B]">{{ method.name }}</span>
              <span class="text-[#9B8879]">{{ method.percent }}%</span>
              <span class="font-medium text-[#57463B]">{{ method.amount }}</span>
            </div>
            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-[#F1EAE2]">
              <div
                class="h-full rounded-full bg-[#80594A]"
                :style="{ width: `${method.percent}%` }"
              />
            </div>
          </div>
        </div>
      </article>
    </div>

    <div class="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.9fr)]">
      <article class="min-w-0 rounded-xl border border-[#F0E9E2] bg-white p-4 sm:p-5">
        <h3 class="text-sm font-semibold text-[#3D2C24]">Best-selling products</h3>
        <div class="mt-4 min-w-0 overflow-x-auto">
          <table class="w-full min-w-[440px] border-collapse text-left text-xs">
            <thead>
              <tr class="border-b border-[#F0E9E2] text-[9px] font-medium uppercase tracking-wide text-[#9B8879]">
                <th class="pb-3 pr-3">Product</th>
                <th class="pb-3 pr-3">Sold</th>
                <th class="pb-3 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="product in activeReport.bestSellingProducts"
                :key="product.rank"
                class="border-b border-[#F4EFEA] last:border-0"
              >
                <td class="py-3 pr-3">
                  <span class="mr-3 text-[#A18F80]">{{ product.rank }}</span>
                  <span class="font-medium text-[#49382E]">{{ product.name }}</span>
                </td>
                <td class="py-3 pr-3 text-[#8B796A]">{{ product.sold }}</td>
                <td class="py-3 text-right font-medium text-[#49382E]">{{ product.revenue }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <article class="rounded-xl border border-[#F0E9E2] bg-white p-4 sm:p-5">
        <h3 class="text-sm font-semibold text-[#3D2C24]">Sales by category</h3>
        <div class="mt-5 space-y-5">
          <div v-for="category in activeReport.salesCategories" :key="category.name">
            <div class="flex items-center justify-between text-[10px]">
              <span class="font-medium text-[#57463B]">{{ category.name }}</span>
              <span class="text-[#9B8879]">{{ category.percent }}%</span>
            </div>
            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-[#F1EAE2]">
              <div
                class="h-full rounded-full bg-[#4B2E22]"
                :style="{ width: `${category.percent}%` }"
              />
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
