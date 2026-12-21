import { ref } from 'vue'

export type InventoryItem = {
  id: number
  name: string
  sku: string
  category: string
  quantity: number
  unit: string
  minimum: number
}

export const inventoryItems = ref<InventoryItem[]>([
  { id: 1, name: 'Coffee Beans - Arabica', sku: 'COF-001', category: 'Coffee', quantity: 34, unit: 'kg', minimum: 10 },
  { id: 2, name: 'Whole Milk', sku: 'MLK-014', category: 'Dairy', quantity: 8, unit: 'L', minimum: 12 },
  { id: 3, name: 'Croissants', sku: 'PAS-022', category: 'Pastry', quantity: 18, unit: 'pcs', minimum: 8 },
  { id: 4, name: 'Chocolate Muffins', sku: 'PAS-025', category: 'Pastry', quantity: 4, unit: 'pcs', minimum: 8 },
  { id: 5, name: 'Paper Cups - 12oz', sku: 'SUP-003', category: 'Supplies', quantity: 120, unit: 'pcs', minimum: 50 },
  { id: 6, name: 'Brown Sugar', sku: 'ING-018', category: 'Ingredients', quantity: 0, unit: 'kg', minimum: 5 },
])
