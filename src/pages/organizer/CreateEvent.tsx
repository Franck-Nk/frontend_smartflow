import React from 'react'
import { useEvents } from '../../contexts/EventContext'
import EventForm from '../../components/organizer/EventForm'
import toast from 'react-hot-toast'

export default function CreateEvent() {
  const { createEvent } = useEvents()

  const handleSubmit = async (data: Omit<import('../../contexts/types').Event, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'createdAt'>) => {
    try {
      const event = await createEvent(data)
      window.location.href = '/organizer/my-events'
      toast.success('Événement créé avec succès')
    } catch (error) {
      // Error is handled in context
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Créer un événement</h1>
        <p className="text-gray-600 mt-1">Remplissez les informations pour créer votre événement</p>
      </div>
      <div className="max-w-3xl">
        <EventForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}