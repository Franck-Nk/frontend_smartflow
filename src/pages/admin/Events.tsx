import React from 'react'
import { useState } from 'react'
import EventManagement from '../../components/admin/EventManagement'
import { eventService } from '../../services/event.service'
import { Event } from '../../contexts/types'
import toast from 'react-hot-toast'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'

export default function AdminEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  React.useEffect(() => {
    eventService.getAll().then(setEvents).catch(() => setEvents([]))
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) return
    try {
      await eventService.delete(id)
      setEvents(events.filter(e => e.id !== id))
      toast.success('Événement supprimé')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la suppression')
    }
  }

  const handleEdit = (event: Event) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handleView = (event: Event) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des événements</h1>
        <p className="text-gray-600 mt-1">Supervision de l'ensemble des événements de la plateforme</p>
      </div>
      <EventManagement events={events} onDelete={handleDelete} onEdit={handleEdit} onView={handleView} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedEvent?.status === 'CANCELLED' ? 'Détails de l\'événement annulé' : 'Détails de l\'événement'} size="lg">
        {selectedEvent && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500">Titre</label>
                <p className="text-sm text-gray-900 mt-1">{selectedEvent.title}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Organisateur</label>
                <p className="text-sm text-gray-900 mt-1">{selectedEvent.organizerName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Date de début</label>
                <p className="text-sm text-gray-900 mt-1">{new Date(selectedEvent.startDate).toLocaleString('fr-FR')}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Date de fin</label>
                <p className="text-sm text-gray-900 mt-1">{new Date(selectedEvent.endDate).toLocaleString('fr-FR')}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Lieu</label>
                <p className="text-sm text-gray-900 mt-1">{selectedEvent.location}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Capacité / Inscrits</label>
                <p className="text-sm text-gray-900 mt-1">{selectedEvent.registeredCount} / {selectedEvent.capacity}</p>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-500">Description</label>
                <p className="text-sm text-gray-900 mt-1">{selectedEvent.description}</p>
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Fermer</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
