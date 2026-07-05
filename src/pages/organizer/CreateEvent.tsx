import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEvents } from '../../contexts/EventContext'
import EventForm from '../../components/organizer/EventForm'
import { Event } from '../../contexts/types'
import toast from 'react-hot-toast'

export default function CreateEvent() {
  const { createEvent, updateEvent } = useEvents()
  const location = useLocation()
  const navigate = useNavigate()
  const editingEvent = (location.state as { event?: Event } | null)?.event

  const handleSubmit = async (data: Omit<Event, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'createdAt'>) => {
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, data)
        navigate('/organizer/my-events')
      } else {
        await createEvent(data)
        navigate('/organizer/my-events')
      }
    } catch {
      // Error handled in context
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {editingEvent ? 'Modifier un événement' : 'Créer un événement'}
        </h1>
        <p className="text-gray-600 mt-1">
          {editingEvent ? 'Mettez à jour les informations de votre événement' : 'Remplissez les informations pour créer votre événement'}
        </p>
      </div>
      <div className="max-w-3xl">
        <EventForm initialData={editingEvent} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}