import React from 'react'
import { cn } from '../../utils/helpers'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline'
  className?: string
}

const variants = {
  default: 'bg-ink-100 text-ink-600',
  primary: 'bg-primary-50 text-primary-700 ring-1 ring-primary-100',
  accent: 'bg-accent-50 text-accent-700 ring-1 ring-accent-100',
  success: 'bg-success-50 text-success-700 ring-1 ring-success-100',
  warning: 'bg-warning-50 text-warning-600 ring-1 ring-warning-100',
  danger: 'bg-danger-50 text-danger-700 ring-1 ring-danger-100',
  outline: 'bg-white/60 text-ink-600 ring-1 ring-ink-200',
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn('badge', variants[variant], className)}>
      {children}
    </span>
  )
}
