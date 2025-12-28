'use client'

import { useParams, useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Loader2, Trash2 } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { TaskForm } from '@/components/task/task-form'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { trpc } from '@/lib/trpc'
import { toast } from 'sonner'
import { UNDO_TIMEOUT } from '@/lib/constants'

export default function TaskDetailPage() {
  const params = useParams()
  const router = useRouter()
  const taskId = params.id as string
  const utils = trpc.useUtils()

  const { data: task, isLoading, error } = trpc.task.getById.useQuery(taskId)

  const deleteMutation = trpc.task.delete.useMutation({
    onSuccess: () => {
      utils.task.getAll.invalidate()
      router.push('/')
    },
  })

  const restoreMutation = trpc.task.restore.useMutation({
    onSuccess: () => {
      utils.task.getAll.invalidate()
    },
  })

  const handleDelete = () => {
    deleteMutation.mutate(taskId, {
      onSuccess: () => {
        toast('已删除任务', {
          description: '5秒内可撤销',
          action: {
            label: '撤销',
            onClick: () => restoreMutation.mutate(taskId),
          },
          duration: UNDO_TIMEOUT,
        })
      },
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto max-w-xl px-4 py-6">
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        </main>
      </div>
    )
  }

  if (error || !task) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto max-w-xl px-4 py-6">
          <div className="text-center py-16">
            <p className="text-red-500 mb-4">任务不存在或已被删除</p>
            <Button onClick={() => router.push('/')}>返回首页</Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-xl px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold text-gray-900">编辑任务</h1>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500">
                  <Trash2 className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>确认删除</DialogTitle>
                  <DialogDescription>
                    确定要删除任务「{task.title}」吗？删除后可在5秒内撤销。
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={() => {}}>取消</Button>
                  <Button variant="destructive" onClick={handleDelete}>删除</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <TaskForm
            taskId={taskId}
            initialData={{
              title: task.title,
              description: task.description,
              categoryId: task.categoryId,
              priority: task.priority,
              dueDate: task.dueDate ? new Date(task.dueDate) : null,
            }}
          />

          <div className="mt-6 pt-4 border-t">
            <p className="text-xs text-gray-400">
              创建于 {format(new Date(task.createdAt), 'yyyy年M月d日 HH:mm', { locale: zhCN })}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}