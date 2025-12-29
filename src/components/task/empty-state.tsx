import Link from 'next/link'
import { ClipboardList, Plus, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  hasFilters?: boolean
}

export function EmptyState({ hasFilters = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="relative mb-6">
        <div className="absolute inset-0 blur-xl bg-cyber-red/20 rounded-full" />
        <div className="relative rounded-full bg-cyber-dark border border-cyber-gray p-6">
          <ClipboardList className="h-12 w-12 text-cyber-red" />
        </div>
        <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-cyber-red animate-pulse" />
      </div>
      
      {hasFilters ? (
        <>
          <h3 className="text-xl font-medium text-gray-100 mb-2">没有找到匹配的任务</h3>
          <p className="text-gray-500 mb-6">尝试调整筛选条件</p>
        </>
      ) : (
        <>
          <h3 className="text-xl font-medium text-gray-100 mb-2">
            系统<span className="text-cyber-red">_</span>空闲中
          </h3>
          <p className="text-gray-500 mb-6">创建你的第一个任务，开始征程</p>
          <Link href="/task/new">
            <Button className="cyber-button gap-2 group">
              <Plus className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" />
              新建任务
            </Button>
          </Link>
        </>
      )}
    </div>
  )
}