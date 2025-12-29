'use client'

import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Calendar, Trash2, ChevronRight } from 'lucide-react'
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
  index?: number
}

export function TaskItem({ task, index = 0 }: TaskItemProps) {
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
        toast('任务已删除', {
          description: '5秒内可撤销此操作',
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
      className={`
        group cyber-card p-4 cursor-pointer
        animate-slide-up
        ${task.completed ? 'opacity-50' : ''}
      `}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-start gap-4">
        {/* 复选框 */}
        <div 
          className="pt-0.5 relative" 
          onClick={handleToggle}
        >
          <Checkbox
            checked={task.completed}
            className={`
              h-5 w-5 rounded border-2 transition-all duration-200
              ${task.completed 
                ? 'border-cyber-red bg-cyber-red text-white' 
                : 'border-cyber-gray hover:border-cyber-red'
              }
            `}
          />
          {task.completed && (
            <div className="absolute inset-0 blur-md bg-cyber-red/50 -z-10" />
          )}
        </div>

        {/* 内容 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3
              className={`
                font-medium text-base transition-all duration-200
                ${task.completed 
                  ? 'text-gray-500 line-through' 
                  : 'text-gray-100 group-hover:text-white'
                }
              `}
            >
              {task.title}
            </h3>
          </div>

          {task.description && (
            <p className={`
              text-sm truncate mb-3 transition-colors duration-200
              ${task.completed ? 'text-gray-600' : 'text-gray-400'}
            `}>
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            <CategoryBadge name={task.category.name} color={task.category.color} />
            <PriorityBadge priority={task.priority} />
            
            {task.dueDate && (
              <span
                className={`
                  inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded border
                  transition-all duration-200
                  ${isOverdue 
                    ? 'text-cyber-red border-cyber-red/50 bg-cyber-red/10 animate-pulse' 
                    : 'text-gray-400 border-cyber-gray bg-cyber-dark'
                  }
                `}
              >
                <Calendar className="h-3 w-3" />
                {format(new Date(task.dueDate), 'M月d日', { locale: zhCN })}
                {isOverdue && <span className="text-cyber-red font-medium">已过期</span>}
              </span>
            )}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-500 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <ChevronRight className="h-4 w-4 text-gray-600 group-hover:text-cyber-red group-hover:translate-x-1 transition-all duration-200" />
        </div>
      </div>

      {/* 左侧发光条 */}
      <div 
        className={`
          absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300
          ${task.completed 
            ? 'bg-gray-600' 
            : task.priority === 'HIGH'
            ? 'bg-cyber-red shadow-[0_0_10px_rgba(255,0,64,0.5)]'
            : task.priority === 'MEDIUM'
            ? 'bg-cyber-blue shadow-[0_0_10px_rgba(0,212,255,0.5)]'
            : 'bg-gray-500'
          }
        `}
      />
    </div>
  )
}