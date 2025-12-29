'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createCategorySchema, type CreateCategoryInput } from '@/lib/validations'
import { cn } from '@/lib/utils'

const colorOptions = [
  { value: '#ff0040', name: '赛博红' },
  { value: '#00d4ff', name: '霓虹蓝' },
  { value: '#b829dd', name: '电紫' },
  { value: '#f9f002', name: '荧光黄' },
  { value: '#10B981', name: '矩阵绿' },
  { value: '#ff6b9d', name: '粉红' },
  { value: '#ff8c00', name: '橙色' },
  { value: '#6B7280', name: '灰色' },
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
      color: initialData?.color || '#ff0040',
    },
  })

  const watchedColor = watch('color')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 分类名称 */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span className="w-1 h-4 bg-cyber-red rounded-full" />
          分类名称
          <span className="text-cyber-red">*</span>
        </label>
        <div className="relative group">
          <Input
            {...register('name')}
            placeholder="输入分类名称..."
            className={cn(
              'cyber-input',
              errors.name && 'border-cyber-red'
            )}
          />
        </div>
        {errors.name && (
          <p className="text-sm text-cyber-red flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-cyber-red" />
            {errors.name.message}
          </p>
        )}
      </div>

      {/* 颜色选择 */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span className="w-1 h-4 bg-cyber-blue rounded-full" />
          选择颜色
        </label>
        <div className="grid grid-cols-4 gap-3">
          {colorOptions.map((color) => (
            <button
              key={color.value}
              type="button"
              onClick={() => setValue('color', color.value)}
              className={cn(
                'relative h-12 rounded-lg transition-all duration-300 group',
                'border-2 hover:scale-105',
                watchedColor === color.value
                  ? 'border-white'
                  : 'border-transparent hover:border-gray-600'
              )}
              style={{ backgroundColor: `${color.value}30` }}
            >
              <div 
                className="absolute inset-2 rounded"
                style={{ backgroundColor: color.value }}
              />
              {watchedColor === color.value && (
                <>
                  <div 
                    className="absolute inset-0 rounded-lg blur-md -z-10"
                    style={{ backgroundColor: `${color.value}50` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check className="h-5 w-5 text-white drop-shadow-lg" />
                  </div>
                </>
              )}
            </button>
          ))}
        </div>
        
        {/* 预览 */}
        <div className="flex items-center gap-2 p-3 rounded-lg bg-cyber-dark border border-cyber-gray">
          <span className="text-sm text-gray-400">预览:</span>
          <span
            className="inline-flex items-center rounded px-3 py-1 text-sm font-medium border"
            style={{
              backgroundColor: `${watchedColor}20`,
              borderColor: `${watchedColor}50`,
              color: watchedColor || '#ff0040',
              textShadow: `0 0 10px ${watchedColor}50`,
            }}
          >
            <span 
              className="w-2 h-2 rounded-full mr-2"
              style={{ 
                backgroundColor: watchedColor,
                boxShadow: `0 0 6px ${watchedColor}`,
              }}
            />
            {watch('name') || '分类名称'}
          </span>
        </div>
      </div>

      {/* 按钮 */}
      <div className="flex gap-3 pt-4 border-t border-cyber-gray">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel} 
          className="flex-1 bg-transparent border-cyber-gray text-gray-300 hover:border-cyber-red/50 hover:text-white hover:bg-cyber-red/10 transition-all duration-200"
        >
          取消
        </Button>
        <Button 
          type="submit" 
          disabled={isLoading} 
          className="flex-1 cyber-button"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              保存中...
            </>
          ) : submitLabel}
        </Button>
      </div>
    </form>
  )
}