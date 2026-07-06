import { cn } from '../../utils/helpers'

export default function Spinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizes = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-[2.5px]',
    lg: 'h-14 w-14 border-[3px]',
  }

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div
        className={cn(
          'animate-spin rounded-full border-primary-500 border-t-transparent',
          sizes[size]
        )}
        role="status"
        aria-label="Chargement"
      />
    </div>
  )
}
