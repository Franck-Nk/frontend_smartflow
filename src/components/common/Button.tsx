import React, { useRef } from 'react'
import gsap from 'gsap'
import { cn } from '../../utils/helpers'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

export default function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  onMouseEnter,
  ...props
}: ButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null)

  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-soft hover:shadow-glow active:scale-[0.98]',
    secondary: 'bg-ink text-white hover:bg-ink-800 shadow-soft active:scale-[0.98]',
    accent: 'bg-accent-500 text-white hover:bg-accent-600 shadow-soft hover:shadow-glow-accent active:scale-[0.98]',
    danger: 'bg-danger-500 text-white hover:bg-danger-600 shadow-soft active:scale-[0.98]',
    ghost: 'bg-transparent text-ink-600 hover:bg-ink-100 hover:text-ink',
    outline: 'bg-white/60 text-ink-700 border border-ink-200 hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-700',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-label gap-1.5',
    md: 'px-5 py-2.5 text-body gap-2',
    lg: 'px-7 py-3.5 text-subtitle gap-2.5',
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (btnRef.current && !disabled && !loading) {
      gsap.to(btnRef.current, { scale: 1.02, duration: 0.15, ease: 'power2.out' })
    }
    onMouseEnter?.(e)
  }

  const handleMouseLeave = () => {
    if (btnRef.current) {
      gsap.to(btnRef.current, { scale: 1, duration: 0.15, ease: 'power2.out' })
    }
  }

  return (
    <button
      ref={btnRef}
      className={cn('btn-premium', variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  )
}
