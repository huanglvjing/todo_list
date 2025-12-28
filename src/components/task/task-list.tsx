'use client'

import { useState } from 'react'
import { Loader2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskItem } from './task-item'
import { TaskFiltersComponent } from './task-filters'
import { EmptyState } from './empty-state'
import { trpc } from '@/lib/trpc'
import { toast } from 'sonner'
import type { TaskFilters } from '@/types'

export function TaskList() {
  const [filters, setFilters] = useState<TaskFilters>({})
  
  const { data: tasks, isLoading, error, refetch } = trpc.task.getAll.useQuery(filters)
  
  const clearCompletedMutation = trpc.task.clearCompleted.useMutation({
    onSuccess: (result) => {
      toast.success(`已清空 ${result.count} 个已完成任务`)
      refetch()
    },
  })

  const completedCount = tasks?.filter((t) => t.completed).length || 0
  const pendingCount = tasks?.filter((t) => !t.completed).length || 0
  const hasFilters = Object.values(filters).some((v) => v !== undefined)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-red-500 mb-4">加载失败：{error.message}</p>
        <Button onClick={() => refetch()}>重试</Button>
      </div>
    )
  }

  const pendingTasks = tasks?.filter((t) => !t.completed) || []
  const completedTasks = tasks?.filter((t) => t.completed) || []

  return (
    <div className="space-y-6">
      <TaskFiltersComponent filters={filters} onFiltersChange={setFilters} />

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          {pendingCount} 个待完成，{completedCount} 个已完成
        </div>
        
        {completedCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-500 hover:text-red-500 gap-1"
            onClick={() => clearCompletedMutation.mutate()}
          >
            <Trash2 className="h-4 w-4" />
            清空已完成
          </Button>
        )}
      </div>

      {tasks?.length === 0 ? (
        <EmptyState hasFilters={hasFilters} />
      ) : (
        <div className="space-y-6">
          {pendingTasks.length > 0 && (
            <div className="space-y-2">
              {pendingTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          )}

          {completedTasks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-400 mb-2">已完成</h3>
              {completedTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}