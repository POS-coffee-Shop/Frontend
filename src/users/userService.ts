
import { ref } from 'vue'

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

export const users = ref<User[]>([
  {
    id: 1,
    name: 'Alex Morgan',
    email: 'alex@morningritual.co',
    role: 'Administrator',
    status: 'Active',
    lastActive: 'Today, 10:32',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: 2,
    name: 'Emma Wilson',
    email: 'emma@morningritual.co',
    role: 'Manager',
    status: 'Active',
    lastActive: 'Today, 10:28',
  },
  {
    id: 3,
    name: 'Liam Parker',
    email: 'liam@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Today, 10:15',
  },
  {
    id: 4,
    name: 'Olivia Brown',
    email: 'olivia@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Today, 09:48',
  },
  {
    id: 5,
    name: 'Noah Davis',
    email: 'noah@morningritual.co',
    role: 'Cashier',
    status: 'Disabled',
    lastActive: 'May 15, 2025',
  },
  {
    id: 6,
    name: 'Ava Thompson',
    email: 'ava@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Today, 08:42',
  },
  {
    id: 7,
    name: 'Mia Johnson',
    email: 'mia@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Today, 08:30',
  },
  {
    id: 8,
    name: 'Ethan White',
    email: 'ethan@morningritual.co',
    role: 'Manager',
    status: 'Active',
    lastActive: 'Today, 08:15',
  },
  {
    id: 9,
    name: 'Sophia Lee',
    email: 'sophia@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Yesterday',
  },
  {
    id: 10,
    name: 'James Hall',
    email: 'james@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Yesterday',
  },
  {
    id: 11,
    name: 'Isabella King',
    email: 'isabella@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Yesterday',
  },
  {
    id: 12,
    name: 'Lucas Green',
    email: 'lucas@morningritual.co',
    role: 'Cashier',
    status: 'Active',
    lastActive: 'Yesterday',
  },
])
