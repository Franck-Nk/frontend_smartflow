import React from 'react'
import { LucideIcon } from 'lucide-react'
import { cn } from '../../utils/helpers'
import Card from './Card'

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  iconClassName?: string
  className?: string
}

export default function StatCard({ label, value, icon: Icon, iconClassName, className }: StatCardProps) {
  return (
    <Card className={cn('group', className)} hover>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-label text-ink-500">{label}</p>
            <p className="stat-value mt-2 group-hover:text-primary-600 transition-colors duration-250">
              {value}
            </p>
          </div>
          <div className={cn(
            'p-3 rounded-sf-lg transition-all duration-250 group-hover:scale-105',
            iconClassName || 'bg-primary-50 text-primary-600'
          )}>
            <Icon className="h-6 w-6" strokeWidth={1.75} />
          </div>
        </div>
      </div>
    </Card>
  )
}
