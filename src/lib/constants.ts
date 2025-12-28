export const PRIORITY_OPTIONS = [
    { value: 'LOW', label: '低', color: 'bg-gray-100 text-gray-600' },
    { value: 'MEDIUM', label: '中', color: 'bg-blue-100 text-blue-600' },
    { value: 'HIGH', label: '高', color: 'bg-red-100 text-red-600' },
  ] as const
  
  export const DEFAULT_CATEGORIES = [
    { name: '工作', color: '#3B82F6', order: 1 },
    { name: '学习', color: '#10B981', order: 2 },
    { name: '生活', color: '#F59E0B', order: 3 },
    { name: '其他', color: '#6B7280', order: 4, isDefault: true },
  ] as const
  
  export const UNDO_TIMEOUT = 5000 