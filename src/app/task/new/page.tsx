import { Header } from '@/components/layout/header'
import { TaskForm } from '@/components/task/task-form'
import { Plus } from 'lucide-react'

export default function NewTaskPage() {
  return (
    <div className="min-h-screen bg-cyber-black">
      {/* 背景效果 */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-dark via-cyber-black to-cyber-black pointer-events-none" />
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />
      
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto max-w-xl px-4 py-8">
          <div className="cyber-card p-6 animate-scale-in">
            {/* 标题 */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-cyber-gray">
              <div className="relative">
                <div className="w-10 h-10 rounded-lg bg-cyber-red/20 border border-cyber-red/50 flex items-center justify-center">
                  <Plus className="h-5 w-5 text-cyber-red" />
                </div>
                <div className="absolute inset-0 blur-md bg-cyber-red/30 -z-10" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-100">
                  新建<span className="text-cyber-red">_</span>任务
                </h1>
                <p className="text-sm text-gray-500">创建一个新的待办事项</p>
              </div>
            </div>
            
            <TaskForm />
          </div>
        </main>
      </div>
    </div>
  )
}