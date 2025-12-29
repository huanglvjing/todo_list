'use client'

import Link from 'next/link'
import { Plus, Settings, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyber-gray bg-cyber-black/95 backdrop-blur supports-[backdrop-filter]:bg-cyber-black/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="relative">
            <Zap className="h-6 w-6 text-cyber-red transition-all duration-300 group-hover:text-cyber-red-glow" />
            <div className="absolute inset-0 blur-sm bg-cyber-red/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="text-xl font-bold text-gray-100 tracking-wider">
            TODO<span className="text-cyber-red animate-text-glow">_</span>CYBER 首页
          </span>
        </Link>

        <div className="flex items-center space-x-3">
          <Link href="/task/new">
            <Button className="cyber-button gap-2 group">
              <Plus className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" />
              <span className="hidden sm:inline">新建任务</span>
            </Button>
          </Link>
          <Link href="/settings">
            <Button 
              variant="ghost" 
              size="icon"
              className="text-gray-400 hover:text-cyber-red hover:bg-cyber-red/10 transition-all duration-200"
            >
              <Settings className="h-5 w-5 transition-transform duration-300 hover:rotate-90" />
            </Button>
          </Link>
        </div>
      </div>
      
      {/* 底部发光线 */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyber-red/50 to-transparent" />
    </header>
  )
}