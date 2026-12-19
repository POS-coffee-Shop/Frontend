import { computed, ref } from 'vue'
import type { Category } from '../types/category'

const initialCategories: Category[] = [
  { id: '1', name: 'Coffee', description: 'Espresso classics, signature blends & cold brews', itemCount: 16, displayOrder: 1, status: 'Visible' },
  { id: '2', name: 'Tea & matcha', description: 'Thoughtfully sourced teas and matcha favorites', itemCount: 8, displayOrder: 2, status: 'Visible' },
  { id: '3', name: 'Pastries', description: 'Freshly baked pastries, every morning', itemCount: 10, displayOrder: 3, status: 'Visible' },
  { id: '4', name: 'Cold beverages', description: 'Refreshing juices, sodas and smoothies', itemCount: 7, displayOrder: 4, status: 'Visible' },
  { id: '5', name: 'Sandwiches', description: 'Made-to-order favorites for lunch', itemCount: 5, displayOrder: 5, status: 'Visible' },
  { id: '6', name: 'Seasonal specials', description: 'Limited-time flavors and seasonal favorites', itemCount: 0, displayOrder: 6, status: 'Hidden' },
]

const categories = ref<Category[]>(initialCategories.map((category) => ({ ...category })))

export function useCategories() {
  const totalItems = computed(() => categories.value.reduce((total, category) => total + category.itemCount, 0))

  function addCategory(category: Omit<Category, 'id' | 'itemCount'>) {
    categories.value.push({ ...category, id: crypto.randomUUID(), itemCount: 0 })
  }

  function updateCategory(id: string, category: Omit<Category, 'id' | 'itemCount'>) {
    const index = categories.value.findIndex((item) => item.id === id)
    const existing = categories.value[index]
    if (index !== -1 && existing) {
      categories.value[index] = {
        id,
        itemCount: existing.itemCount,
        ...category,
      }
    }
  }

  function deleteCategory(id: string) {
    categories.value = categories.value.filter((category) => category.id !== id)
  }

  return { categories, totalItems, addCategory, updateCategory, deleteCategory }
}