import { ref } from 'vue'

export type InventoryItem = {
  id: number
  name: string
  sku: string
  category: string
  quantity: number
  unit: string
  minimum: number
  reorderAt: number
  lastRestock: string
}

export const inventoryItems = ref<InventoryItem[]>([
  { id: 1, name: 'Espresso blend beans', sku: 'INV-001', category: 'Coffee', quantity: 2.5, reorderAt: 5, unit: 'kg', minimum: 5, lastRestock: 'May 18, 2025' },
  { id: 2, name: 'Whole milk', sku: 'INV-002', category: 'Dairy', quantity: 8, reorderAt: 15, unit: 'L', minimum: 12, lastRestock: 'May 18, 2025' },
  { id: 3, name: 'Oat milk', sku: 'INV-003', category: 'Dairy', quantity: 4, reorderAt: 8, unit: 'L', minimum: 5, lastRestock: 'May 17, 2025' },
  { id: 4, name: 'Matcha powder', sku: 'INV-004', category: 'Ingredients', quantity: 1.8, reorderAt: 0.5, unit: 'kg', minimum: 1, lastRestock: 'May 16, 2025' },
  { id: 5, name: 'Vanilla syrup', sku: 'INV-005', category: 'Ingredients', quantity: 6, reorderAt: 2, unit: 'L', minimum: 3, lastRestock: 'May 15, 2025' },
  { id: 6, name: 'Takeaway cups - 12 oz', sku: 'SUP-001', category: 'Supplies', quantity: 640, reorderAt: 200, unit: 'pcs', minimum: 150, lastRestock: 'May 14, 2025' },
])
