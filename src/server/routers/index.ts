import { router } from '../trpc'
import { taskRouter } from './task'
import { categoryRouter } from './category'

export const appRouter = router({
  task: taskRouter,
  category: categoryRouter,
})

export type AppRouter = typeof appRouter