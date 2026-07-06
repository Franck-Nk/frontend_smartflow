import React from 'react'
import { Link } from 'react-router-dom'
import { Event } from '../../contexts/types'
import EventCard from '../common/EventCard'
import { Calendar } from 'lucide-react'

interface EventListProps {
  events: Event[]
  onEdit: (event: Event) => void
  onDelete: (id: string) => void
}

export default function EventList({ events, onEdit, onDelete }: EventListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          showActions
          onEdit={() => onEdit(event)}
          onDelete={() => onDelete(event.id)}
        />
      ))}
      {events.length === 0 && (
        <div className="col-span-full text-center py-20">
          <Calendar className="h-12 w-12 text-ink-300 mx-auto mb-5" strokeWidth={1.5} />
          <p className="text-body text-ink-500 mb-4">Aucun événement créé pour le moment</p>
          <Link to="/organizer/create-event" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
            Créer votre premier événement
          </Link>
        </div>
      )}
    </div>
  )
}
