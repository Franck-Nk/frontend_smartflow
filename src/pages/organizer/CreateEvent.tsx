import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEvents } from '../../contexts/EventContext'
import EventForm from '../../components/organizer/EventForm'
import PageHeader from '../../components/common/PageHeader'
import { Event } from '../../contexts/types'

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
    <div className="page-container">
      <PageHeader
        title={editingEvent ? 'Modifier un événement' : 'Créer un événement'}
        subtitle={
          editingEvent
            ? 'Mettez à jour les informations de votre événement'
            : 'Remplissez les informations pour créer votre événement'
        }
      />
      <div className="max-w-3xl">
        <EventForm initialData={editingEvent} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
