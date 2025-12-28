'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { CalendarIcon, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { trpc } from '@/lib/trpc'
import { createTaskSchema, type CreateTaskInput } from '@/lib/validations'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface TaskFormProps {
  taskId?: string
  initialData?: {
    title: string
    description: string | null
    categoryId: string
    priority: 'LOW' | 'MEDIUM' | 'HIGH'
    dueDate: Date | null
  }
}

export function TaskForm({ taskId, initialData }: TaskFormProps) {
  const router = useRouter()
  const utils = trpc.useUtils()
  const isEditing = !!taskId

  const { data: categories } = trpc.category.getAll.useQuery()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      categoryId: initialData?.categoryId || '',
      priority: initialData?.priority || 'MEDIUM',
      dueDate: initialData?.dueDate || null,
    },
  })

  const watchedPriority = watch('priority')
  const watchedDueDate = watch('dueDate')
  const watchedCategoryId = watch('categoryId')

  // 设置默认分类
  useEffect(() => {
    if (!initialData?.categoryId && categories && categories.length > 0) {
      const defaultCategory = categories.find((c) => c.isDefault) || categories[0]
      setValue('categoryId', defaultCategory.id)
    }
  }, [categories, initialData?.categoryId, setValue])

  const createMutation = trpc.task.create.useMutation({
    onSuccess: () => {
      toast.success('任务创建成功')
      utils.task.getAll.invalidate()
      router.push('/')
    },
    onError: (error) => {
      toast.error('创建失败：' + error.message)
    },
  })

  const updateMutation = trpc.task.update.useMutation({
    onSuccess: () => {
      toast.success('任务更新成功')
      utils.task.getAll.invalidate()
      router.push('/')
    },
    onError: (error) => {
      toast.error('更新失败：' + error.message)
    },
  })

  const onSubmit = (data: CreateTaskInput) => {
    if (isEditing) {
      updateMutation.mutate({ id: taskId, ...data })
    } else {
      createMutation.mutate(data)
    }
  }

  const handleBack = () => {
    if (isDirty) {
      if (confirm('有未保存的修改，确定离开？')) {
        router.push('/')
      }
    } else {
      router.push('/')
    }
  }

  const isLoading = createMutation.isPending || updateMutation.isPending

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 标题 */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          标题 <span className="text-red-500">*</span>
        </label>
        <Input
          {...register('title')}
          placeholder="输入任务标题"
          className={cn(errors.title && 'border-red-500 focus-visible:ring-red-500')}
        />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      {/* 描述 */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">描述</label>
        <Textarea
          {...register('description')}
          placeholder="添加描述（可选）"
          rows={3}
          className="resize-none"
        />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      {/* 分类和优先级 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">分类</label>
          <Select
            value={watchedCategoryId}
            onValueChange={(value) => setValue('categoryId', value, { shouldDirty: true })}
          >
            <SelectTrigger>
              <SelectValue placeholder="选择分类" />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: category.color || '#6B7280' }}
                    />
                    {category.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.categoryId && (
            <p className="text-sm text-red-500">{errors.categoryId.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">优先级</label>
          <div className="flex rounded-md border">
            {(['LOW', 'MEDIUM', 'HIGH'] as const).map((priority) => (
              <button
                key={priority}
                type="button"
                onClick={() => setValue('priority', priority, { shouldDirty: true })}
                className={cn(
                  'flex-1 py-2 text-sm font-medium transition-colors',
                  priority === 'LOW' && 'rounded-l-md',
                  priority === 'HIGH' && 'rounded-r-md',
                  watchedPriority === priority
                    ? priority === 'HIGH'
                      ? 'bg-red-500 text-white'
                      : priority === 'MEDIUM'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                )}
              >
                {priority === 'HIGH' ? '高' : priority === 'MEDIUM' ? '中' : '低'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 截止日期 */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">截止日期</label>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className={cn(
                  'flex-1 justify-start text-left font-normal',
                  !watchedDueDate && 'text-gray-500'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {watchedDueDate
                  ? format(new Date(watchedDueDate), 'yyyy年M月d日')
                  : '选择日期'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={watchedDueDate ? new Date(watchedDueDate) : undefined}
                onSelect={(date) => setValue('dueDate', date || null, { shouldDirty: true })}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {watchedDueDate && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setValue('dueDate', null, { shouldDirty: true })}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* 按钮 */}
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
          className="flex-1"
        >
          取消
        </Button>
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? '保存中...' : isEditing ? '保存修改' : '创建任务'}
        </Button>
      </div>
    </form>
  )
}