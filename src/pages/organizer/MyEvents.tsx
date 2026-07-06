import React from 'react'
import { useEvents } from '../../contexts/EventContext'
import EventList from '../../components/organizer/EventList'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import { Event } from '../../contexts/types'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'

export default function MyEvents() {
  const { events, fetchMyEvents, deleteEvent } = useEvents()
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
        await deleteEvent(id)
        await fetchMyEvents()
      } catch {
        // Error handled in context
      }
    }
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Mes événements"
        subtitle="Gérez l'ensemble de vos événements"
        action={
          <Button onClick={() => navigate('/organizer/create-event')}>
            <Plus className="h-4 w-4" strokeWidth={2} />
            Créer un événement
          </Button>
        }
      />
      <EventList events={events} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}
