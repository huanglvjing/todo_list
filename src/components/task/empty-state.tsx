import Link from 'next/link'
import { ClipboardList, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  hasFilters?: boolean
}

export function EmptyState({ hasFilters = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="rounded-full bg-gray-100 p-4 mb-4">
        <ClipboardList className="h-8 w-8 text-gray-400" />
      </div>
      
      {hasFilters ? (
        <>
          <h3 className="text-lg font-medium text-gray-900 mb-1">没有找到匹配的任务</h3>
          <p className="text-gray-500 mb-4">尝试调整筛选条件</p>
        </>
      ) : (
        <>
          <h3 className="text-lg font-medium text-gray-900 mb-1">还没有任务</h3>
          <p className="text-gray-500 mb-4">创建你的第一个任务吧</p>
          <Link href="/task/new">
            <Button className="gap-1">
              <Plus className="h-4 w-4" />
              新建任务
            </Button>
          </Link>
        </>
      )}
    </div>
  )
}