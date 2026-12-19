export interface Category {
  id: string
  name: string
  description: string
  itemCount: number
  displayOrder: number
  status: 'Visible' | 'Hidden'
}