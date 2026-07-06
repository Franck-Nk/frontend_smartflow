import React from 'react'
import { cn } from '../../utils/helpers'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
  glass?: boolean
}

export default function Card({ children, className, onClick, hover = false, glass = true }: CardProps) {
  return (
    <div
      className={cn(
        glass ? 'glass-card' : 'bg-white rounded-sf-xl shadow-soft border border-ink-100',
        'overflow-hidden transition-all duration-250',
        (onClick || hover) && 'cursor-pointer hover:shadow-soft-md hover:border-primary-100/60',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
}

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div className="px-6 py-5 border-b border-ink-100/80 flex items-center justify-between">
      <div>
        <h3 className="text-h3 font-heading text-ink">{title}</h3>
        {subtitle && <p className="text-caption text-ink-500 mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('p-6', className)}>{children}</div>
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-6 py-4 border-t border-ink-100/80 bg-ink-50/50', className)}>
      {children}
    </div>
  )
}
