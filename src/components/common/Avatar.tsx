import React from 'react'
import { cn } from '../../utils/helpers'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'h-8 w-8 text-caption',
  md: 'h-10 w-10 text-label',
  lg: 'h-12 w-12 text-body',
}

export default function Avatar({ name, size = 'md', className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center',
        'text-white font-medium ring-2 ring-white shadow-soft',
        sizes[size],
        className
      )}
    >
      {initials}
    </div>
  )
}
