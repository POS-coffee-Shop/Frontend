import { ref } from 'vue'
import type { Category } from '../types/category'

export function useCategories() {
  const categories = ref<Category[]>([
    { id: 'coffee', name: 'Coffee', description: 'Espresso classics, signature blends & cold brews', itemCount: 18, displayOrder: 1, isVisible: true },
    { id: 'tea-matcha', name: 'Tea & matcha', description: 'Thoughtfully sourced teas and matcha favorites', itemCount: 8, displayOrder: 2, isVisible: true },
    { id: 'pastries', name: 'Pastries', description: 'Freshly baked pastries, every morning', itemCount: 10, displayOrder: 3, isVisible: true },
    { id: 'cold-beverages', name: 'Cold beverages', description: 'Refreshing juices, sodas and smoothies', itemCount: 7, displayOrder: 4, isVisible: true },
    { id: 'sandwiches', name: 'Sandwiches', description: 'Made-to-order favorites for lunch', itemCount: 5, displayOrder: 5, isVisible: true },
    { id: 'seasonal-specials', name: 'Seasonal specials', description: 'Limited-time flavors and seasonal favorites', itemCount: 0, displayOrder: 6, isVisible: false },
  ])

  function addCategory(category: Omit<Category, 'id' | 'itemCount'>) {
    categories.value.push({ ...category, id: crypto.randomUUID(), itemCount: 0 })
  }

  function updateCategory(id: string, updates: Partial<Omit<Category, 'id'>>) {
    const category = categories.value.find((item) => item.id === id)
    if (category) Object.assign(category, updates)
  }

  function removeCategory(id: string) {
    categories.value = categories.value.filter((category) => category.id !== id)
  }

  return { categories, addCategory, updateCategory, removeCategory }
}