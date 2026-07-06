import React from 'react'
import Card from '../common/Card'
import { Event } from '../../contexts/types'
import { getStatusLabel, getStatusColor } from '../../utils/helpers'
import { Trash2, Edit, Eye } from 'lucide-react'
import Badge from '../common/Badge'

interface EventManagementProps {
  events: Event[]
  onDelete: (id: string) => void
  onEdit: (event: Event) => void
  onView: (event: Event) => void
}

export default function EventManagement({ events, onDelete, onEdit, onView }: EventManagementProps) {
  return (
    <Card hover={false} className="!p-0">
      <div className="overflow-x-auto">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Événement</th>
              <th>Organisateur</th>
              <th>Date</th>
              <th>Capacité</th>
              <th>Statut</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>
                  <div>
                    <div className="text-label font-medium text-ink">{event.title}</div>
                    <div className="text-caption text-ink-400 mt-0.5">{event.location}</div>
                  </div>
                </td>
                <td>{event.organizerName}</td>
                <td>{new Date(event.startDate).toLocaleDateString('fr-FR')}</td>
                <td>
                  <span className="font-accent font-medium">{event.registeredCount}</span>
                  <span className="text-ink-400"> / {event.capacity}</span>
                </td>
                <td>
                  <Badge className={getStatusColor(event.status)}>
                    {getStatusLabel(event.status)}
                  </Badge>
                </td>
                <td className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(event)}
                      className="p-2 rounded-sf text-ink-400 hover:text-ink hover:bg-ink-100 transition-colors"
                      aria-label="Voir"
                    >
                      <Eye className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                    <button
                      onClick={() => onEdit(event)}
                      className="p-2 rounded-sf text-primary-500 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                      aria-label="Modifier"
                    >
                      <Edit className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                    <button
                      onClick={() => onDelete(event.id)}
                      className="p-2 rounded-sf text-danger-500 hover:text-danger-700 hover:bg-danger-50 transition-colors"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {events.length === 0 && (
          <div className="text-center py-16">
            <p className="text-body text-ink-400">Aucun événement trouvé</p>
          </div>
        )}
      </div>
    </Card>
  )
}
