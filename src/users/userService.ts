
export interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Disabled'
  lastActive: string
  avatar?: string
}

export type UserFormData = Omit<User, 'id' | 'lastActive'>
