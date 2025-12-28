'use client'

import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Calendar, Trash2 } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { CategoryBadge } from '@/components/category/category-badge'
import { PriorityBadge } from './priority-badge'
import { trpc } from '@/lib/trpc'
import { toast } from 'sonner'
import { UNDO_TIMEOUT } from '@/lib/constants'
import type { Task, Category } from '@/types'

interface TaskItemProps {
  task: Task & { category: Category }
}

export function TaskItem({ task }: TaskItemProps) {
  const router = useRouter()
  const utils = trpc.useUtils()
  
  const toggleMutation = trpc.task.toggleComplete.useMutation({
    onSuccess: () => {
      utils.task.getAll.invalidate()
    },
  })

  const deleteMutation = trpc.task.delete.useMutation({
    onSuccess: () => {
      utils.task.getAll.invalidate()
    },
  })

  const restoreMutation = trpc.task.restore.useMutation({
    onSuccess: () => {
      utils.task.getAll.invalidate()
    },
  })

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleMutation.mutate(task.id)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    deleteMutation.mutate(task.id, {
      onSuccess: () => {
        toast('已删除任务', {
          description: '5秒内可撤销',
          action: {
            label: '撤销',
            onClick: () => restoreMutation.mutate(task.id),
          },
          duration: UNDO_TIMEOUT,
        })
      },
    })
  }

  const handleClick = () => {
    router.push(`/task/${task.id}`)
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed

  return (
    <div
      onClick={handleClick}
      className={`group flex items-start gap-3 rounded-lg border p-4 transition-all hover:shadow-sm cursor-pointer ${
        task.completed ? 'bg-gray-50 opacity-60' : 'bg-white hover:border-gray-300'
      }`}
    >
      <div className="pt-0.5" onClick={handleToggle}>
        <Checkbox
          checked={task.completed}
          className="h-5 w-5"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3
            className={`font-medium truncate ${
              task.completed ? 'text-gray-400 line-through' : 'text-gray-900'
            }`}
          >
            {task.title}
          </h3>
        </div>

        {task.description && (
          <p className={`text-sm truncate mb-2 ${task.completed ? 'text-gray-400' : 'text-gray-500'}`}>
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          <CategoryBadge name={task.category.name} color={task.category.color} />
          <PriorityBadge priority={task.priority} />
          
          {task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 text-xs ${
                isOverdue ? 'text-red-600' : 'text-gray-500'
              }`}
            >
              <Calendar className="h-3 w-3" />
              {format(new Date(task.dueDate), 'M月d日', { locale: zhCN })}
              {isOverdue && <span className="text-red-600">(已过期)</span>}
            </span>
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-gray-400 hover:text-red-500"
        onClick={handleDelete}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}