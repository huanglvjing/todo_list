import { Header } from '@/components/layout/header'
import { TaskList } from '@/components/task/task-list'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-2xl px-4 py-6">
        <TaskList />
      </main>
    </div>
  )
}