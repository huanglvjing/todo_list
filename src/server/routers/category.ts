import { router, publicProcedure } from '../trpc'
import { db } from '../db'
import { createCategorySchema, updateCategorySchema } from '@/lib/validations'
import { z } from 'zod'

export const categoryRouter = router({
  // 获取所有分类
  getAll: publicProcedure.query(async () => {
    const categories = await db.category.findMany({
      where: { deletedAt: null },
      orderBy: { order: 'asc' },
      include: {
        _count: {
          select: { tasks: { where: { deletedAt: null } } }
        }
      }
    })
    return categories
  }),

  // 获取单个分类
  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      const category = await db.category.findUnique({
        where: { id: input },
      })
      return category
    }),

  // 创建分类
  create: publicProcedure
    .input(createCategorySchema)
    .mutation(async ({ input }) => {
      const maxOrder = await db.category.aggregate({
        _max: { order: true },
        where: { deletedAt: null }
      })
      
      const category = await db.category.create({
        data: {
          ...input,
          order: (maxOrder._max.order ?? 0) + 1,
        },
      })
      return category
    }),

  // 更新分类
  update: publicProcedure
    .input(updateCategorySchema)
    .mutation(async ({ input }) => {
      const { id, ...data } = input
      const category = await db.category.update({
        where: { id },
        data,
      })
      return category
    }),

  // 删除分类（软删除）
  delete: publicProcedure
    .input(z.string())
    .mutation(async ({ input }) => {
      // 检查是否有任务使用此分类
      const taskCount = await db.task.count({
        where: { categoryId: input, deletedAt: null }
      })
      
      if (taskCount > 0) {
        throw new Error(`该分类下还有 ${taskCount} 个任务，请先移动或删除`)
      }
      
      const category = await db.category.update({
        where: { id: input },
        data: { deletedAt: new Date() },
      })
      return category
    }),

  // 恢复删除的分类
  restore: publicProcedure
    .input(z.string())
    .mutation(async ({ input }) => {
      const category = await db.category.update({
        where: { id: input },
        data: { deletedAt: null },
      })
      return category
    }),
})