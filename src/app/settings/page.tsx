import { Header } from '@/components/layout/header'
import { CategoryManager } from '@/components/category/category-manager'
import { Settings, Sparkles } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-cyber-black">
      {/* 背景效果 */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-dark via-cyber-black to-cyber-black pointer-events-none" />
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />
      
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto max-w-2xl px-4 py-8">
          {/* 页面标题 */}
          <div className="mb-8 animate-slide-down">
            <div className="flex items-center gap-3 mb-2">
              <div className="relative">
                <Settings className="h-8 w-8 text-cyber-red" />
                <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-cyber-yellow animate-pulse" />
              </div>
              <h1 className="text-3xl font-bold text-gray-100">
                系统<span className="text-cyber-red">_</span>设置
              </h1>
            </div>
            <p className="text-gray-500">管理你的任务分类和系统配置</p>
          </div>
          
          {/* 分类管理卡片 */}
          <div className="cyber-card p-6 animate-scale-in">
            <CategoryManager />
          </div>

          {/* 版本信息 */}
          <div className="mt-8 text-center animate-fade-in">
            <p className="text-xs text-gray-600">
              TODO<span className="text-cyber-red">_</span>CYBER v1.0.0
            </p>
            <p className="text-xs text-gray-700 mt-1">
              Powered by Next.js + tRPC + Prisma
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}