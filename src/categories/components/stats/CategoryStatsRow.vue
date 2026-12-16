<script setup lang="ts">
import { computed } from 'vue'
import type { Category } from '../../types/category'

const props = defineProps<{ categories: Category[] }>()
const totalProducts = computed(() => props.categories.reduce((total, category) => total + category.itemCount, 0))
</script>

<template>
  <section class="stats-grid" aria-label="Category statistics">
    <article class="stat-card">
      <span class="stat-label">Total categories</span>
      <strong class="stat-value">{{ categories.length }}</strong>
      <span class="stat-note">Simple, organized navigation</span>
    </article>
    <article class="stat-card">
      <span class="stat-label">Products organized</span>
      <strong class="stat-value">{{ totalProducts }}</strong>
      <span class="stat-note">Every item has a category</span>
    </article>
    <article class="stat-card">
      <span class="stat-label">Most popular</span>
      <strong class="stat-value stat-word">Coffee</strong>
      <span class="stat-note">62% of total revenue</span>
    </article>
  </section>
</template>