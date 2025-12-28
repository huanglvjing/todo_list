import { Priority } from '@prisma/client'

export type { Priority }

export interface Task {
  id: string
  title: string
  description: string | null
  priority: Priority
  dueDate: Date | null
  completed: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  categoryId: string
  category?: Category
}

export interface Category {
  id: string
  name: string
  color: string | null
  order: number
  isDefault: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  tasks?: Task[]
}

export interface TaskFilters {
  search?: string
  categoryId?: string
  priority?: Priority
  completed?: boolean
  hasNoDueDate?: boolean
}