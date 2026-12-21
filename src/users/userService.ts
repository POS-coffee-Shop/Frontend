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

// Get API Base URL from .env
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// GET: Fetch all users
export async function getUsers(): Promise<User[]> {
  const response = await fetch(`${API_BASE_URL}/users`)

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status}`)
  }

  return await response.json()
}