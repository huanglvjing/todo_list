'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createCategorySchema, type CreateCategoryInput } from '@/lib/validations'
import { cn } from '@/lib/utils'

const colorOptions = [
  '#3B82F6', // 蓝色
  '#10B981', // 绿色
  '#F59E0B', // 橙色
  '#EF4444', // 红色
  '#8B5CF6', // 紫色
  '#EC4899', // 粉色
  '#6B7280', // 灰色
  '#14B8A6', // 青色
]

interface CategoryFormProps {
  initialData?: {
    name: string
    color: string | null
  }
  onSubmit: (data: CreateCategoryInput) => void
  onCancel: () => void
  isLoading?: boolean
  submitLabel?: string
}

export function CategoryForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
  submitLabel = '保存',
}: CategoryFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateCategoryInput>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      name: initialData?.name || '',
      color: initialData?.color || '#3B82F6',
    },
  })

  const watchedColor = watch('color')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          分类名称 <span className="text-red-500">*</span>
        </label>
        <Input
          {...register('name')}
          placeholder="输入分类名称"
          className={cn(errors.name && 'border-red-500')}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">颜色</label>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setValue('color', color)}
              className={cn(
                'w-8 h-8 rounded-full transition-all',
                watchedColor === color && 'ring-2 ring-offset-2 ring-gray-400'
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          取消
        </Button>
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? '保存中...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}