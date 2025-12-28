import { Header } from '@/components/layout/header'
import { TaskForm } from '@/components/task/task-form'

export default function NewTaskPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-xl px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-6">新建任务</h1>
          <TaskForm />
        </div>
      </main>
    </div>
  )
}