import { Header } from '@/components/layout/header'
import { TaskList } from '@/components/task/task-list'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cyber-black">
      {/* 背景效果 */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-dark via-cyber-black to-cyber-black pointer-events-none" />
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />
      
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto max-w-2xl px-4 py-8">
          <div className="mb-8 animate-slide-down">
            <h1 className="text-3xl font-bold text-gray-100 mb-2">
              任务<span className="text-cyber-red">_</span>终端
            </h1>
            <p className="text-gray-500">管理你的任务，掌控你的时间</p>
          </div>
          <TaskList />
        </main>
      </div>
    </div>
  )
}