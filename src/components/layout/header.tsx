'use client'

import Link from 'next/link'
import { Plus, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold text-gray-900">Todo</span>
        </Link>

        <div className="flex items-center space-x-2">
          <Link href="/task/new">
            <Button size="sm" className="gap-1">
              <Plus className="h-4 w-4" />
              新建任务
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}