import React from 'react'
import { useState } from 'react'
import EventManagement from '../../components/admin/EventManagement'
import PageHeader from '../../components/common/PageHeader'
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
    <div className="page-container">
      <PageHeader
        title="Gestion des événements"
        subtitle="Supervision de l'ensemble des événements de la plateforme"
      />
      <EventManagement events={events} onDelete={handleDelete} onEdit={handleEdit} onView={handleView} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedEvent?.status === 'CANCELLED' ? 'Détails de l\'événement annulé' : 'Détails de l\'événement'}
        size="lg"
      >
        {selectedEvent && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: 'Titre', value: selectedEvent.title },
                { label: 'Organisateur', value: selectedEvent.organizerName },
                { label: 'Date de début', value: new Date(selectedEvent.startDate).toLocaleString('fr-FR') },
                { label: 'Date de fin', value: new Date(selectedEvent.endDate).toLocaleString('fr-FR') },
                { label: 'Lieu', value: selectedEvent.location },
                { label: 'Capacité / Inscrits', value: `${selectedEvent.registeredCount} / ${selectedEvent.capacity}` },
              ].map(({ label, value }) => (
                <div key={label}>
                  <label className="block text-caption text-ink-400">{label}</label>
                  <p className="text-body text-ink mt-1">{value}</p>
                </div>
              ))}
              <div className="col-span-2">
                <label className="block text-caption text-ink-400">Description</label>
                <p className="text-body text-ink mt-1">{selectedEvent.description}</p>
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
