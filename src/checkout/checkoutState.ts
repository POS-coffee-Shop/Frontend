import { computed, ref } from 'vue'

export type ProductCategory = 'Coffee' | 'Tea & matcha' | 'Pastries'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  description: string
  price: number
  image: string
}

interface CartEntry {
  productId: string
  quantity: number
}

export const products: Product[] = [
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    category: 'Coffee',
    description: 'Regular · Whole milk',
    price: 5.5,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'Espresso · Foamed milk',
    price: 4.75,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Coffee',
    description: 'Double espresso',
    price: 3.5,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'Pastries',
    description: 'Warmed',
    price: 3.5,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'iced-matcha',
    name: 'Iced Matcha',
    category: 'Tea & matcha',
    description: 'Ceremonial matcha',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'iced-mocha',
    name: 'Iced Mocha',
    category: 'Coffee',
    description: 'Chocolate · Espresso',
    price: 6,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85',
  },
]

export const cartItems = ref<CartEntry[]>([
  { productId: 'iced-latte', quantity: 2 },
  { productId: 'butter-croissant', quantity: 1 },
])

export const orderNote = ref('')

export const cartLines = computed(() =>
  cartItems.value.flatMap((entry) => {
    const product = products.find((item) => item.id === entry.productId)
    return product ? [{ product, quantity: entry.quantity }] : []
  }),
)

export const subtotal = computed(() =>
  cartLines.value.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
)

export const tax = computed(() => subtotal.value * 0.08)
export const total = computed(() => subtotal.value + tax.value)

export function addToCart(productId: string) {
  const existing = cartItems.value.find((item) => item.productId === productId)
  if (existing) {
    existing.quantity += 1
    return
  }

  cartItems.value.push({ productId, quantity: 1 })
}

export function changeQuantity(productId: string, change: number) {
  const item = cartItems.value.find((entry) => entry.productId === productId)
  if (!item) return

  item.quantity += change
  if (item.quantity <= 0) {
    cartItems.value = cartItems.value.filter((entry) => entry.productId !== productId)
  }
}

export function clearCart() {
  cartItems.value = []
  orderNote.value = ''
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}
