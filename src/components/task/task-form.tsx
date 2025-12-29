'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { CalendarIcon, X, Save, ArrowLeft, Sparkles } from 'lucide-react'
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
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span className="w-1 h-4 bg-cyber-red rounded-full" />
          任务标题
          <span className="text-cyber-red">*</span>
        </label>
        <div className="relative group">
          <Input
            {...register('title')}
            placeholder="输入任务标题..."
            className={cn(
              'cyber-input text-lg font-medium',
              errors.title && 'border-cyber-red focus:ring-cyber-red/50'
            )}
          />
          <div className="absolute inset-0 rounded border border-cyber-red/0 group-focus-within:border-cyber-red/30 pointer-events-none transition-all duration-300" />
        </div>
        {errors.title && (
          <p className="text-sm text-cyber-red flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-cyber-red" />
            {errors.title.message}
          </p>
        )}
      </div>

      {/* 描述 */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span className="w-1 h-4 bg-gray-500 rounded-full" />
          描述
          <span className="text-gray-500 text-xs">（可选）</span>
        </label>
        <div className="relative group">
          <Textarea
            {...register('description')}
            placeholder="添加任务描述..."
            rows={4}
            className="cyber-input resize-none"
          />
          <div className="absolute inset-0 rounded border border-cyber-red/0 group-focus-within:border-cyber-red/30 pointer-events-none transition-all duration-300" />
        </div>
        {errors.description && (
          <p className="text-sm text-cyber-red">{errors.description.message}</p>
        )}
      </div>

      {/* 分类和优先级 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 分类 */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
            <span className="w-1 h-4 bg-cyber-blue rounded-full" />
            分类
          </label>
          <Select
            value={watchedCategoryId}
            onValueChange={(value) => setValue('categoryId', value, { shouldDirty: true })}
          >
            <SelectTrigger className="bg-cyber-dark border-cyber-gray text-gray-200 hover:border-cyber-red/50 transition-all duration-200">
              <SelectValue placeholder="选择分类" />
            </SelectTrigger>
            <SelectContent className="bg-cyber-darker border-cyber-gray">
              {categories?.map((category) => (
                <SelectItem 
                  key={category.id} 
                  value={category.id}
                  className="text-gray-300 focus:bg-cyber-red/20 focus:text-white"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ 
                        backgroundColor: category.color || '#6B7280',
                        boxShadow: `0 0 8px ${category.color || '#6B7280'}50`
                      }}
                    />
                    {category.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.categoryId && (
            <p className="text-sm text-cyber-red">{errors.categoryId.message}</p>
          )}
        </div>

        {/* 优先级 */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
            <span className="w-1 h-4 bg-cyber-purple rounded-full" />
            优先级
          </label>
          <div className="flex rounded-lg border border-cyber-gray overflow-hidden">
            {(['LOW', 'MEDIUM', 'HIGH'] as const).map((priority) => (
              <button
                key={priority}
                type="button"
                onClick={() => setValue('priority', priority, { shouldDirty: true })}
                className={cn(
                  'flex-1 py-2.5 text-sm font-medium transition-all duration-300 relative',
                  watchedPriority === priority
                    ? priority === 'HIGH'
                      ? 'bg-cyber-red text-white'
                      : priority === 'MEDIUM'
                      ? 'bg-cyber-blue text-white'
                      : 'bg-gray-600 text-white'
                    : 'bg-cyber-dark text-gray-400 hover:text-gray-200 hover:bg-cyber-gray/50'
                )}
              >
                {watchedPriority === priority && (
                  <div 
                    className={cn(
                      'absolute inset-0 blur-md -z-10',
                      priority === 'HIGH' ? 'bg-cyber-red/50' : priority === 'MEDIUM' ? 'bg-cyber-blue/50' : 'bg-gray-500/50'
                    )} 
                  />
                )}
                {priority === 'HIGH' ? '高' : priority === 'MEDIUM' ? '中' : '低'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 截止日期 */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span className="w-1 h-4 bg-cyber-yellow rounded-full" />
          截止日期
          <span className="text-gray-500 text-xs">（可选）</span>
        </label>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className={cn(
                  'flex-1 justify-start text-left font-normal bg-cyber-dark border-cyber-gray text-gray-300 hover:border-cyber-red/50 hover:bg-cyber-dark transition-all duration-200',
                  !watchedDueDate && 'text-gray-500'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-cyber-red" />
                {watchedDueDate
                  ? format(new Date(watchedDueDate), 'yyyy年M月d日')
                  : '选择截止日期'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-cyber-darker border-cyber-gray" align="start">
              <Calendar
                mode="single"
                selected={watchedDueDate ? new Date(watchedDueDate) : undefined}
                onSelect={(date) => setValue('dueDate', date || null, { shouldDirty: true })}
                initialFocus
                className="bg-cyber-darker text-gray-200"
              />
            </PopoverContent>
          </Popover>
          {watchedDueDate && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setValue('dueDate', null, { shouldDirty: true })}
              className="text-gray-400 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* 按钮 */}
      <div className="flex gap-3 pt-6 border-t border-cyber-gray">
        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
          className="flex-1 bg-transparent border-cyber-gray text-gray-300 hover:border-cyber-red/50 hover:text-white hover:bg-cyber-red/10 transition-all duration-200 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          取消
        </Button>
        <Button 
          type="submit" 
          disabled={isLoading} 
          className="flex-1 cyber-button gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              保存中...
            </>
          ) : (
            <>
              {isEditing ? <Save className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
              {isEditing ? '保存修改' : '创建任务'}
            </>
          )}
        </Button>
      </div>
    </form>
  )
}