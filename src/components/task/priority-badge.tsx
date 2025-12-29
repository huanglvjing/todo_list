import { Priority } from '@prisma/client'

const priorityConfig = {
  HIGH: { 
    label: '高', 
    className: 'bg-cyber-red/20 text-cyber-red border-cyber-red/50',
    glow: 'rgba(255, 0, 64, 0.5)'
  },
  MEDIUM: { 
    label: '中', 
    className: 'bg-cyber-blue/20 text-cyber-blue border-cyber-blue/50',
    glow: 'rgba(0, 212, 255, 0.5)'
  },
  LOW: { 
    label: '低', 
    className: 'bg-gray-500/20 text-gray-400 border-gray-500/50',
    glow: 'rgba(156, 163, 175, 0.3)'
  },
}

interface PriorityBadgeProps {
  priority: Priority
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority]
  
  return (
    <span 
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium border transition-all duration-200 hover:scale-105 ${config.className}`}
      style={{ textShadow: `0 0 10px ${config.glow}` }}
    >
      <span className="relative flex h-1.5 w-1.5 mr-1.5">
        {priority === 'HIGH' && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-red opacity-75" />
        )}
        <span 
          className="relative inline-flex rounded-full h-1.5 w-1.5"
          style={{ backgroundColor: priority === 'HIGH' ? '#ff0040' : priority === 'MEDIUM' ? '#00d4ff' : '#9ca3af' }}
        />
      </span>
      {config.label}
    </span>
  )
}