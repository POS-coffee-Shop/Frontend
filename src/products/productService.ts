
import type { Product, ProductFormData } from './types/product'

// API base URL will be provided by the backend team later.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// Temporary product data for frontend development
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Caffè Latte',
    sku: 'COF-002',
    category: 'Coffee',
    price: 4.5,
    status: 'Available',
    imageUrl:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80',
    description: 'Espresso with steamed milk and a thin layer of foam',
  },
  {
    id: '2',
    name: 'Iced Americano',
    sku: 'COF-004',
    category: 'Coffee',
    price: 3.75,
    status: 'Available',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs0XA1QAPiG30VdkleA2UU_vW4JSaP9vt-MOT_qY0qhw&s=10',
    description: 'Espresso shots over ice with cold water',
  },
  {
    id: '3',
    name: 'Cappuccino',
    sku: 'COF-003',
    category: 'Coffee',
    price: 4.75,
    status: 'Available',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbPeGpztd7S3lME6fVUSZEaZlgLoYqcr9MoT8FXcpIjA&s=10',
    description: 'Equal parts espresso, steamed milk, and milk foam',
  },
  {
    id: '4',
    name: 'Matcha Latte',
    sku: 'TEA-002',
    category: 'Tea & matcha',
    price: 5,
    status: 'Available',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj7TxjKzrD-7MYKkldNeTAEX7qxRF6YKiWBVzu-KB0mg&s=10',
    description: 'Ceremonial grade matcha with steamed milk',
  },
  {
    id: '5',
    name: 'Butter Croissant',
    sku: 'BAK-001',
    category: 'Bakery',
    price: 3.5,
    status: 'Available',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_rFZBBFR9XQv_1n_yhsPmQzlqvinLU13HEzu1j1UcA&s=10',
    description: 'Flaky, golden-brown French pastry baked fresh daily',
  },
  {
    id: '6',
    name: 'Mocha',
    sku: 'COF-006',
    category: 'Coffee',
    price: 5.25,
    status: 'Available',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRagtFlbrjsoqecZ6pZQoLlggFyfzLY35d03wSKCETZg&s=10',
    description: 'Espresso with chocolate and steamed milk',
  },
]

// Check API configuration before making requests
function getApiUrl(): string {
  if (!API_BASE_URL) {
    throw new Error('API base URL is not configured.')
  }

  return API_BASE_URL.replace(/\/$/, '')
}

// GET: Fetch all products
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${getApiUrl()}/products`)

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`)
  }

  return await response.json()
}

// POST: Create a product
export async function createProduct(
  data: ProductFormData,
): Promise<Product> {
  const response = await fetch(`${getApiUrl()}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Failed to create product: ${response.status}`)
  }

  return await response.json()
}

// PUT: Update a product
export async function updateProduct(
  id: string,
  data: Partial<ProductFormData>,
): Promise<Product> {
  const response = await fetch(`${getApiUrl()}/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Failed to update product: ${response.status}`)
  }

  return await response.json()
}

// DELETE: Delete a product
export async function deleteProduct(id: string): Promise<void> {
  const response = await fetch(`${getApiUrl()}/products/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error(`Failed to delete product: ${response.status}`)
  }
}
