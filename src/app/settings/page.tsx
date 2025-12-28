import { Header } from '@/components/layout/header'
import { CategoryManager } from '@/components/category/category-manager'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-2xl px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">设置</h1>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <CategoryManager />
        </div>
      </main>
    </div>
  )
}