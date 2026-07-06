import React from 'react'
import gsap from 'gsap'
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react'
import { Event } from '../../contexts/types'
import { cn, getStatusLabel, getStatusColor, getCategoryLabel } from '../../utils/helpers'
import Badge from './Badge'
import Button from './Button'

interface EventCardProps {
  event: Event
  onClick?: () => void
  showActions?: boolean
  onEdit?: () => void
  onDelete?: () => void
  className?: string
}

const categoryGradients: Record<string, string> = {
  CONFERENCE: 'from-primary-600/80 to-accent-600/60',
  WORKSHOP: 'from-accent-600/80 to-primary-500/60',
  CONCERT: 'from-primary-700/90 to-primary-500/70',
  EXHIBITION: 'from-ink-700/80 to-primary-600/60',
  SPORT: 'from-accent-500/80 to-accent-700/70',
  OTHER: 'from-primary-600/70 to-ink-600/60',
}

export default function EventCard({
  event,
  onClick,
  showActions = false,
  onEdit,
  onDelete,
  className,
}: EventCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const spotsLeft = event.capacity - event.registeredCount
  const isAlmostFull = spotsLeft <= event.capacity * 0.2 && spotsLeft > 0
  const isFull = spotsLeft <= 0

  const handleMouseEnter = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, { y: -4, duration: 0.25, ease: 'power2.out' })
    }
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, { y: 0, duration: 0.25, ease: 'power2.out' })
    }
  }

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative glass-card overflow-hidden',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="relative h-52 overflow-hidden">
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-105"
          />
        ) : (
          <div className={cn(
            'w-full h-full bg-gradient-to-br',
            categoryGradients[event.category] || categoryGradients.OTHER
          )} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <Badge className={getStatusColor(event.status)}>
            {getStatusLabel(event.status)}
          </Badge>
          <Badge variant="outline" className="backdrop-blur-md bg-white/20 text-white border-white/30 ring-white/20">
            {getCategoryLabel(event.category)}
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-h3 font-heading text-ink mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors duration-250">
          {event.title}
        </h3>
        <p className="text-body text-ink-500 mb-5 line-clamp-2 leading-relaxed">
          {event.description}
        </p>

        <div className="space-y-2.5 mb-5">
          <div className="flex items-center gap-2.5 text-caption text-ink-500">
            <MapPin className="h-4 w-4 text-primary-500 flex-shrink-0" strokeWidth={1.75} />
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center gap-2.5 text-caption text-ink-500">
            <Calendar className="h-4 w-4 text-primary-500 flex-shrink-0" strokeWidth={1.75} />
            <span>{new Date(event.startDate).toLocaleDateString('fr-FR', {
              weekday: 'short', day: 'numeric', month: 'long', year: 'numeric'
            })}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-5 border-t border-ink-100">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
            <span className={cn(
              'font-accent text-sm font-semibold',
              isFull ? 'text-danger-600' : isAlmostFull ? 'text-warning-600' : 'text-ink-700'
            )}>
              {event.registeredCount}/{event.capacity}
            </span>
            <span className="text-caption text-ink-400">places</span>
          </div>

          {showActions ? (
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {onEdit && (
                <Button size="sm" variant="ghost" onClick={onEdit}>Modifier</Button>
              )}
              {onDelete && (
                <Button size="sm" variant="danger" onClick={onDelete}>Supprimer</Button>
              )}
            </div>
          ) : onClick ? (
            <span className="inline-flex items-center gap-1.5 text-label text-primary-600 font-medium group-hover:gap-2.5 transition-all duration-250">
              Découvrir
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}
