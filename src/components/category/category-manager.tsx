'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, GripVertical } from 'lucide-react'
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
    return <div className="text-center py-8 text-gray-500">加载中...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-gray-900">分类管理</h2>
        <Button size="sm" onClick={() => setIsCreateOpen(true)} className="gap-1">
          <Plus className="h-4 w-4" />
          新建分类
        </Button>
      </div>

      <div className="space-y-2">
        {categories?.map((category) => (
          <div
            key={category.id}
            className="flex items-center justify-between p-3 bg-white rounded-lg border"
          >
            <div className="flex items-center gap-3">
              <GripVertical className="h-4 w-4 text-gray-300" />
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: category.color || '#6B7280' }}
              />
              <span className="font-medium text-gray-900">{category.name}</span>
              {category.isDefault && (
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                  默认
                </span>
              )}
              <span className="text-sm text-gray-400">
                {category._count.tasks} 个任务
              </span>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-gray-600"
                onClick={() => setEditingCategory(category)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-red-500"
                onClick={() => setDeletingCategory(category)}
                disabled={category.isDefault}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* 创建分类弹窗 */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建分类</DialogTitle>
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑分类</DialogTitle>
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认删除</DialogTitle>
            <DialogDescription>
              {deletingCategory && deletingCategory._count.tasks > 0
                ? `该分类下还有 ${deletingCategory._count.tasks} 个任务，请先移动或删除这些任务。`
                : `确定要删除分类「${deletingCategory?.name}」吗？此操作不可撤销。`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingCategory(null)}>
              取消
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deletingCategory?._count.tasks !== 0 || deleteMutation.isPending}
            >
              {deleteMutation.isPending ? '删除中...' : '删除'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}