import { z } from 'zod'

export const createTaskSchema = z.object({
  title: z.string().min(1, '标题不能为空').max(100, '标题最多100个字符'),
  description: z.string().max(500, '描述最多500个字符').optional(),
  categoryId: z.string().min(1, '请选择分类'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
  dueDate: z.date().nullable().optional(),
})

export const updateTaskSchema = createTaskSchema.partial().extend({
  id: z.string(),
  completed: z.boolean().optional(),
})

export const createCategorySchema = z.object({
  name: z.string().min(1, '分类名不能为空').max(20, '分类名最多20个字符'),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, '请输入有效的颜色值').optional(),
})

export const updateCategorySchema = createCategorySchema.partial().extend({
  id: z.string(),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type CreateCategoryInput = z.infer<typeof createCategorySchema>
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>