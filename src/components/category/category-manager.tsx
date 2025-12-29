'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, Tag, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CategoryForm } from './category-form'
import { trpc } from '@/lib/trpc'
import { toast } from 'sonner'
import type { CreateCategoryInput } from '@/lib/validations'

interface Category {
  id: string
  name: string
  color: string | null
  isDefault: boolean
  _count: {
    tasks: number
  }
}

export function CategoryManager() {
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null)

  const utils = trpc.useUtils()
  const { data: categories, isLoading } = trpc.category.getAll.useQuery()

  const createMutation = trpc.category.create.useMutation({
    onSuccess: () => {
      toast.success('分类创建成功')
      utils.category.getAll.invalidate()
      setIsCreateOpen(false)
    },
    onError: (error) => {
      toast.error('创建失败：' + error.message)
    },
  })

  const updateMutation = trpc.category.update.useMutation({
    onSuccess: () => {
      toast.success('分类更新成功')
      utils.category.getAll.invalidate()
      setEditingCategory(null)
    },
    onError: (error) => {
      toast.error('更新失败：' + error.message)
    },
  })

  const deleteMutation = trpc.category.delete.useMutation({
    onSuccess: () => {
      toast.success('分类删除成功')
      utils.category.getAll.invalidate()
      setDeletingCategory(null)
    },
    onError: (error) => {
      toast.error('删除失败：' + error.message)
    },
  })

  const handleCreate = (data: CreateCategoryInput) => {
    createMutation.mutate(data)
  }

  const handleUpdate = (data: CreateCategoryInput) => {
    if (!editingCategory) return
    updateMutation.mutate({ id: editingCategory.id, ...data })
  }

  const handleDelete = () => {
    if (!deletingCategory) return
    deleteMutation.mutate(deletingCategory.id)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-cyber-red" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 标题和新建按钮 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-cyber-purple/20 border border-cyber-purple/50 flex items-center justify-center">
              <Tag className="h-4 w-4 text-cyber-purple" />
            </div>
          </div>
          <h2 className="text-lg font-medium text-gray-100">分类管理</h2>
        </div>
        <Button 
          size="sm" 
          onClick={() => setIsCreateOpen(true)} 
          className="cyber-button gap-1.5"
        >
          <Plus className="h-4 w-4" />
          新建分类
        </Button>
      </div>

      {/* 分类列表 */}
      <div className="space-y-2">
        {categories?.map((category, index) => (
          <div
            key={category.id}
            className="group cyber-card p-4 flex items-center justify-between animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-4">
              {/* 颜色指示器 */}
              <div className="relative">
                <span
                  className="w-4 h-4 rounded-full block"
                  style={{ 
                    backgroundColor: category.color || '#6B7280',
                    boxShadow: `0 0 10px ${category.color || '#6B7280'}50`
                  }}
                />
              </div>
              
              {/* 名称和标签 */}
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-100">{category.name}</span>
                {category.isDefault && (
                  <span className="text-xs bg-cyber-red/20 text-cyber-red px-2 py-0.5 rounded border border-cyber-red/30">
                    默认
                  </span>
                )}
              </div>
              
              {/* 任务数量 */}
              <span className="text-sm text-gray-500">
                {category._count.tasks} 个任务
              </span>
            </div>

            {/* 操作按钮 */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-cyber-blue hover:bg-cyber-blue/10 transition-all duration-200"
                onClick={() => setEditingCategory(category)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                onClick={() => setDeletingCategory(category)}
                disabled={category.isDefault}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/* 左侧发光条 */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-[2px]"
              style={{ 
                backgroundColor: category.color || '#6B7280',
                boxShadow: `0 0 8px ${category.color || '#6B7280'}50`
              }}
            />
          </div>
        ))}
      </div>

      {/* 创建分类弹窗 */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="bg-cyber-darker border-cyber-gray">
          <DialogHeader>
            <DialogTitle className="text-gray-100 flex items-center gap-2">
              <Plus className="h-5 w-5 text-cyber-red" />
              新建分类
            </DialogTitle>
          </DialogHeader>
          <CategoryForm
            onSubmit={handleCreate}
            onCancel={() => setIsCreateOpen(false)}
            isLoading={createMutation.isPending}
            submitLabel="创建"
          />
        </DialogContent>
      </Dialog>

      {/* 编辑分类弹窗 */}
      <Dialog open={!!editingCategory} onOpenChange={() => setEditingCategory(null)}>
        <DialogContent className="bg-cyber-darker border-cyber-gray">
          <DialogHeader>
            <DialogTitle className="text-gray-100 flex items-center gap-2">
              <Pencil className="h-5 w-5 text-cyber-blue" />
              编辑分类
            </DialogTitle>
          </DialogHeader>
          {editingCategory && (
            <CategoryForm
              initialData={{
                name: editingCategory.name,
                color: editingCategory.color,
              }}
              onSubmit={handleUpdate}
              onCancel={() => setEditingCategory(null)}
              isLoading={updateMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* 删除确认弹窗 */}
      <Dialog open={!!deletingCategory} onOpenChange={() => setDeletingCategory(null)}>
        <DialogContent className="bg-cyber-darker border-cyber-gray">
          <DialogHeader>
            <DialogTitle className="text-gray-100 flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-cyber-red" />
              确认删除
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {deletingCategory && deletingCategory._count.tasks > 0
                ? <>该分类下还有 <span className="text-cyber-red font-medium">{deletingCategory._count.tasks}</span> 个任务，请先移动或删除这些任务。</>
                : <>确定要删除分类「<span className="text-cyber-red">{deletingCategory?.name}</span>」吗？此操作不可撤销。</>}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => setDeletingCategory(null)}
              className="bg-transparent border-cyber-gray text-gray-300 hover:bg-cyber-gray/50"
            >
              取消
            </Button>
            <Button
              onClick={handleDelete}
              disabled={deletingCategory?._count.tasks !== 0 || deleteMutation.isPending}
              className="bg-cyber-red hover:bg-cyber-red-glow text-white disabled:opacity-50"
            >
              {deleteMutation.isPending ? '删除中...' : '确认删除'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}