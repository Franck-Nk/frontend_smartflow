import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../common/Card'
import { Event } from '../../contexts/types'
import { getStatusLabel, getStatusColor } from '../../utils/helpers'
import { formatDate } from '../../utils/helpers'
import { Calendar, MapPin, Users } from 'lucide-react'
import Button from '../common/Button'

interface EventListProps {
  events: Event[]
  onEdit: (event: Event) => void
  onDelete: (id: string) => void
}

export default function EventList({ events, onEdit, onDelete }: EventListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <Card key={event.id} className="hover:shadow-lg transition-shadow">
          {event.imageUrl && (
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-48 object-cover rounded-t-xl"
            />
          )}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                {getStatusLabel(event.status)}
              </span>
              <span className="text-xs text-gray-500 capitalize">{event.category}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{event.title}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(event.startDate)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>{event.registeredCount}/{event.capacity} places</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <Button size="sm" variant="ghost" onClick={() => onEdit(event)}>Modifier</Button>
              <Button size="sm" variant="danger" onClick={() => onDelete(event.id)}>Supprimer</Button>
            </div>
          </div>
        </Card>
      ))}
      {events.length === 0 && (
        <div className="col-span-full text-center py-12">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Aucun événement créé pour le moment</p>
          <Link to="/organizer/create-event" className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block">
            Créer votre premier événement
          </Link>
        </div>
      )}
    </div>
  )
}