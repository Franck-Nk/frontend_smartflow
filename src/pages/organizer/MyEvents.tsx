import React from 'react'
import { useEvents } from '../../contexts/EventContext'
import EventList from '../../components/organizer/EventList'
import { Event } from '../../contexts/types'
import { useNavigate } from 'react-router-dom'
import { eventService } from '../../services/event.service'
import toast from 'react-hot-toast'

export default function MyEvents() {
  const { events, fetchMyEvents } = useEvents()
  const navigate = useNavigate()

  React.useEffect(() => {
    fetchMyEvents()
  }, [fetchMyEvents])

  const handleEdit = (event: Event) => {
    navigate('/organizer/create-event', { state: { event } })
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      try {
        await eventService.delete(id)
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Erreur lors de la suppression')
      }
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes événements</h1>
          <p className="text-gray-600 mt-1">Gérez l'ensemble de vos événements</p>
        </div>
        <button
          onClick={() => navigate('/organizer/create-event')}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          Créer un événement
        </button>
      </div>
      <EventList events={events} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}