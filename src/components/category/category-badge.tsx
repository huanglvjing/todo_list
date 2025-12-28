interface CategoryBadgeProps {
    name: string
    color: string | null
  }
  
  export function CategoryBadge({ name, color }: CategoryBadgeProps) {
    return (
      <span
        className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
        style={{
          backgroundColor: color ? `${color}20` : '#6B728020',
          color: color || '#6B7280',
        }}
      >
        {name}
      </span>
    )
  }