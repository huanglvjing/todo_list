import { router, publicProcedure } from '../trpc'
import { db } from '../db'
import { createTaskSchema, updateTaskSchema } from '@/lib/validations'
import { z } from 'zod'
import { Priority } from '@prisma/client'

export const taskRouter = router({
  // 获取所有任务（支持筛选和搜索）
  getAll: publicProcedure
    .input(z.object({
      search: z.string().optional(),
      categoryId: z.string().optional(),
      priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
      completed: z.boolean().optional(),
      hasNoDueDate: z.boolean().optional(),
    }).optional())
    .query(async ({ input }) => {
      const where: any = { deletedAt: null }

      if (input?.search) {
        where.OR = [
          { title: { contains: input.search } },
          { description: { contains: input.search } },
        ]
      }

      if (input?.categoryId) {
        where.categoryId = input.categoryId
      }

      if (input?.priority) {
        where.priority = input.priority
      }

      if (input?.completed !== undefined) {
        where.completed = input.completed
      }

      if (input?.hasNoDueDate) {
        where.dueDate = null
      }

      const tasks = await db.task.findMany({
        where,
        include: { category: true },
        orderBy: [
          { completed: 'asc' },
          { priority: 'desc' },
          { dueDate: 'asc' },
          { createdAt: 'desc' },
        ],
      })

      // 自定义排序：未完成在前，已完成在后
      // 未完成：高→中→低，同优先级按截止日期正序（无截止日期放最后）
      const priorityOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 }
      
      return tasks.sort((a, b) => {
        // 先按完成状态排序
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1
        }
        
        // 再按优先级排序
        const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
        if (priorityDiff !== 0) return priorityDiff
        
        // 最后按截止日期排序（无截止日期放最后）
        if (a.dueDate === null && b.dueDate === null) return 0
        if (a.dueDate === null) return 1
        if (b.dueDate === null) return -1
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      })
    }),

  // 获取单个任务
  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      const task = await db.task.findUnique({
        where: { id: input },
        include: { category: true },
      })
      return task
    }),

  // 创建任务
  create: publicProcedure
    .input(createTaskSchema)
    .mutation(async ({ input }) => {
      const task = await db.task.create({
        data: {
          title: input.title,
          description: input.description || null,
          categoryId: input.categoryId,
          priority: input.priority,
          dueDate: input.dueDate || null,
        },
        include: { category: true },
      })
      return task
    }),

  // 更新任务
  update: publicProcedure
    .input(updateTaskSchema)
    .mutation(async ({ input }) => {
      const { id, ...data } = input
      const task = await db.task.update({
        where: { id },
        data,
        include: { category: true },
      })
      return task
    }),

  // 切换完成状态
  toggleComplete: publicProcedure
    .input(z.string())
    .mutation(async ({ input }) => {
      const task = await db.task.findUnique({ where: { id: input } })
      if (!task) throw new Error('任务不存在')
      
      const updated = await db.task.update({
        where: { id: input },
        data: { completed: !task.completed },
        include: { category: true },
      })
      return updated
    }),

  // 删除任务（软删除）
  delete: publicProcedure
    .input(z.string())
    .mutation(async ({ input }) => {
      const task = await db.task.update({
        where: { id: input },
        data: { deletedAt: new Date() },
        include: { category: true },
      })
      return task
    }),

  // 恢复删除的任务
  restore: publicProcedure
    .input(z.string())
    .mutation(async ({ input }) => {
      const task = await db.task.update({
        where: { id: input },
        data: { deletedAt: null },
        include: { category: true },
      })
      return task
    }),

  // 清空已完成任务
  clearCompleted: publicProcedure.mutation(async () => {
    const result = await db.task.updateMany({
      where: { completed: true, deletedAt: null },
      data: { deletedAt: new Date() },
    })
    return { count: result.count }
  }),
})