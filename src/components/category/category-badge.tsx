interface CategoryBadgeProps {
    name: string
    color: string | null
  }
  
  export function CategoryBadge({ name, color }: CategoryBadgeProps) {
    const bgColor = color || '#6B7280'
    
    return (
      <span
        className="inline-flex items-center rounded px-2 py-0.5 text-xs font-medium border transition-all duration-200 hover:scale-105"
        style={{
          backgroundColor: `${bgColor}20`,
          borderColor: `${bgColor}50`,
          color: bgColor,
          textShadow: `0 0 10px ${bgColor}50`,
        }}
      >
        <span 
          className="w-1.5 h-1.5 rounded-full mr-1.5"
          style={{ 
            backgroundColor: bgColor,
            boxShadow: `0 0 6px ${bgColor}`,
          }}
        />
        {name}
      </span>
    )
  }