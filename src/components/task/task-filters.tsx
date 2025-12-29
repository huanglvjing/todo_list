'use client'

import { Search, X, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { trpc } from '@/lib/trpc'
import type { TaskFilters } from '@/types'

interface TaskFiltersProps {
  filters: TaskFilters
  onFiltersChange: (filters: TaskFilters) => void
}

export function TaskFiltersComponent({ filters, onFiltersChange }: TaskFiltersProps) {
  const { data: categories } = trpc.category.getAll.useQuery()

  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, search: value || undefined })
  }

  const handleCategoryChange = (value: string) => {
    onFiltersChange({ ...filters, categoryId: value === 'all' ? undefined : value })
  }

  const handlePriorityChange = (value: string) => {
    onFiltersChange({
      ...filters,
      priority: value === 'all' ? undefined : (value as 'LOW' | 'MEDIUM' | 'HIGH'),
    })
  }

  const handleCompletedChange = (value: string) => {
    onFiltersChange({
      ...filters,
      completed: value === 'all' ? undefined : value === 'completed',
    })
  }

  const handleClearFilters = () => {
    onFiltersChange({})
  }

  const hasActiveFilters = filters.search || filters.categoryId || filters.priority || filters.completed !== undefined

  return (
    <div className="space-y-4 animate-fade-in">
      {/* 搜索框 */}
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 transition-colors duration-200 group-focus-within:text-cyber-red" />
        <Input
          placeholder="搜索任务..."
          value={filters.search || ''}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="cyber-input pl-10"
        />
        <div className="absolute inset-0 rounded border border-cyber-red/0 group-focus-within:border-cyber-red/50 pointer-events-none transition-all duration-200" />
      </div>

      {/* 筛选器 */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-gray-400">
          <Filter className="h-4 w-4" />
          <span className="text-sm">筛选</span>
        </div>

        <Select value={filters.categoryId || 'all'} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-[130px] bg-cyber-dark border-cyber-gray text-gray-300 hover:border-cyber-red/50 transition-colors duration-200">
            <SelectValue placeholder="分类" />
          </SelectTrigger>
          <SelectContent className="bg-cyber-darker border-cyber-gray">
            <SelectItem value="all" className="text-gray-300 focus:bg-cyber-red/20 focus:text-white">全部分类</SelectItem>
            {categories?.map((category) => (
              <SelectItem 
                key={category.id} 
                value={category.id}
                className="text-gray-300 focus:bg-cyber-red/20 focus:text-white"
              >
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

        <Select value={filters.priority || 'all'} onValueChange={handlePriorityChange}>
          <SelectTrigger className="w-[130px] bg-cyber-dark border-cyber-gray text-gray-300 hover:border-cyber-red/50 transition-colors duration-200">
            <SelectValue placeholder="优先级" />
          </SelectTrigger>
          <SelectContent className="bg-cyber-darker border-cyber-gray">
            <SelectItem value="all" className="text-gray-300 focus:bg-cyber-red/20 focus:text-white">全部优先级</SelectItem>
            <SelectItem value="HIGH" className="text-cyber-red focus:bg-cyber-red/20 focus:text-white">高优先级</SelectItem>
            <SelectItem value="MEDIUM" className="text-cyber-blue focus:bg-cyber-red/20 focus:text-white">中优先级</SelectItem>
            <SelectItem value="LOW" className="text-gray-400 focus:bg-cyber-red/20 focus:text-white">低优先级</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.completed === undefined ? 'all' : filters.completed ? 'completed' : 'pending'} onValueChange={handleCompletedChange}>
          <SelectTrigger className="w-[130px] bg-cyber-dark border-cyber-gray text-gray-300 hover:border-cyber-red/50 transition-colors duration-200">
            <SelectValue placeholder="状态" />
          </SelectTrigger>
          <SelectContent className="bg-cyber-darker border-cyber-gray">
            <SelectItem value="all" className="text-gray-300 focus:bg-cyber-red/20 focus:text-white">全部状态</SelectItem>
            <SelectItem value="pending" className="text-cyber-yellow focus:bg-cyber-red/20 focus:text-white">进行中</SelectItem>
            <SelectItem value="completed" className="text-green-400 focus:bg-cyber-red/20 focus:text-white">已完成</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleClearFilters} 
            className="gap-1.5 text-gray-400 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200"
          >
            <X className="h-4 w-4" />
            清除
          </Button>
        )}
      </div>
    </div>
  )
}