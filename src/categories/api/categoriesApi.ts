import type { Category } from '../types/category'

export interface CategoriesApi {
  list(): Promise<Category[]>
  create(category: Omit<Category, 'id' | 'itemCount'>): Promise<Category>
  update(id: string, category: Partial<Omit<Category, 'id'>>): Promise<Category>
  remove(id: string): Promise<void>
}