import React from 'react'
import { cn } from '../../utils/helpers'
import { useGsapFadeIn } from '../../hooks/useGsap'

interface PageHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  className?: string
}

export default function PageHeader({ title, subtitle, action, className }: PageHeaderProps) {
  const ref = useGsapFadeIn<HTMLDivElement>()

  return (
    <div ref={ref} className={cn('flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4', className)}>
      <div>
        <h1 className="text-h1 font-heading text-ink tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-body text-ink-500 mt-2 max-w-2xl">{subtitle}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}
