export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  status: 'Available' | 'Unavailable'
  imageUrl?: string
  description?: string
}

export type ProductFormData = Omit<Product, 'id'>
