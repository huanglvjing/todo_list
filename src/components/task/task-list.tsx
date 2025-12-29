'use client'

import { useState } from 'react'
import { Loader2, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react'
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
      <div className="flex flex-col items-center justify-center py-20">
        <div className="relative">
          <Loader2 className="h-10 w-10 animate-spin text-cyber-red" />
          <div className="absolute inset-0 blur-xl bg-cyber-red/30" />
        </div>
        <p className="mt-4 text-gray-500 animate-pulse">系统加载中...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="rounded-full bg-cyber-red/20 p-4 mb-4">
          <AlertCircle className="h-8 w-8 text-cyber-red" />
        </div>
        <p className="text-cyber-red mb-2">系统错误</p>
        <p className="text-gray-500 mb-4 text-sm">{error.message}</p>
        <Button onClick={() => refetch()} className="cyber-button">
          重新连接
        </Button>
      </div>
    )
  }

  const pendingTasks = tasks?.filter((t) => !t.completed) || []
  const completedTasks = tasks?.filter((t) => t.completed) || []

  return (
    <div className="space-y-6">
      <TaskFiltersComponent filters={filters} onFiltersChange={setFilters} />

      {/* 统计信息 */}
      <div className="flex items-center justify-between py-2 border-b border-cyber-gray">
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1.5 text-gray-400">
            <span className="w-2 h-2 rounded-full bg-cyber-yellow animate-pulse" />
            {pendingCount} 进行中
          </span>
          <span className="flex items-center gap-1.5 text-gray-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
            {completedCount} 已完成
          </span>
        </div>
        
        {completedCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-gray-500 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200"
            onClick={() => clearCompletedMutation.mutate()}
            disabled={clearCompletedMutation.isPending}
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
          {/* 进行中的任务 */}
          {pendingTasks.length > 0 && (
            <div className="space-y-3">
              {pendingTasks.map((task, index) => (
                <TaskItem key={task.id} task={task} index={index} />
              ))}
            </div>
          )}

          {/* 已完成的任务 */}
          {completedTasks.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-3">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-cyber-gray to-transparent" />
                <span>已完成</span>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-cyber-gray to-transparent" />
              </h3>
              {completedTasks.map((task, index) => (
                <TaskItem key={task.id} task={task} index={index} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}