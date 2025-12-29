'use client'

import { useParams, useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Loader2, Trash2, Edit3, Clock, AlertCircle } from 'lucide-react'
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
        toast('任务已删除', {
          description: '5秒内可撤销此操作',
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
      <div className="min-h-screen bg-cyber-black">
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-dark via-cyber-black to-cyber-black pointer-events-none" />
        <div className="relative z-10">
          <Header />
          <main className="container mx-auto max-w-xl px-4 py-8">
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <Loader2 className="h-10 w-10 animate-spin text-cyber-red" />
                <div className="absolute inset-0 blur-xl bg-cyber-red/30" />
              </div>
              <p className="mt-4 text-gray-500 animate-pulse">加载任务数据...</p>
            </div>
          </main>
        </div>
      </div>
    )
  }

  if (error || !task) {
    return (
      <div className="min-h-screen bg-cyber-black">
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-dark via-cyber-black to-cyber-black pointer-events-none" />
        <div className="relative z-10">
          <Header />
          <main className="container mx-auto max-w-xl px-4 py-8">
            <div className="cyber-card p-8 text-center animate-fade-in">
              <div className="rounded-full bg-cyber-red/20 p-4 mb-4 inline-flex">
                <AlertCircle className="h-8 w-8 text-cyber-red" />
              </div>
              <h2 className="text-xl font-bold text-gray-100 mb-2">任务不存在</h2>
              <p className="text-gray-500 mb-6">该任务可能已被删除或不存在</p>
              <Button onClick={() => router.push('/')} className="cyber-button">
                返回首页
              </Button>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cyber-black">
      {/* 背景效果 */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-dark via-cyber-black to-cyber-black pointer-events-none" />
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />
      
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto max-w-xl px-4 py-8">
          <div className="cyber-card p-6 animate-scale-in">
            {/* 标题栏 */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-cyber-gray">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-cyber-blue/20 border border-cyber-blue/50 flex items-center justify-center">
                    <Edit3 className="h-5 w-5 text-cyber-blue" />
                  </div>
                  <div className="absolute inset-0 blur-md bg-cyber-blue/30 -z-10" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-100">
                    编辑<span className="text-cyber-red">_</span>任务
                  </h1>
                  <p className="text-sm text-gray-500">修改任务详情</p>
                </div>
              </div>
              
              {/* 删除按钮 */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-gray-400 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-cyber-darker border-cyber-gray">
                  <DialogHeader>
                    <DialogTitle className="text-gray-100 flex items-center gap-2">
                      <Trash2 className="h-5 w-5 text-cyber-red" />
                      确认删除
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      确定要删除任务「<span className="text-cyber-red">{task.title}</span>」吗？删除后可在5秒内撤销。
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter className="gap-2">
                    <Button 
                      variant="outline" 
                      className="bg-transparent border-cyber-gray text-gray-300 hover:bg-cyber-gray/50"
                    >
                      取消
                    </Button>
                    <Button 
                      onClick={handleDelete}
                      className="bg-cyber-red hover:bg-cyber-red-glow text-white"
                    >
                      确认删除
                    </Button>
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

            {/* 创建时间 */}
            <div className="mt-6 pt-4 border-t border-cyber-gray flex items-center gap-2 text-xs text-gray-500">
              <Clock className="h-3.5 w-3.5" />
              创建于 {format(new Date(task.createdAt), 'yyyy年M月d日 HH:mm', { locale: zhCN })}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}