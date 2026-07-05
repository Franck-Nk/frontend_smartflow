import React, { useState, useEffect } from 'react'
import AttendanceList from '../../components/organizer/AttendanceList'
import { registrationService } from '../../services/registration.service'
import { Registration } from '../../contexts/types'
import { eventService } from '../../services/event.service'
import { Event } from '../../contexts/types'
import { Select } from '../../components/common/Input'
import Card from '../../components/common/Card'
import toast from 'react-hot-toast'

export default function Attendance() {
  const [myEvents, setMyEvents] = useState<Event[]>([])
  const [selectedEventId, setSelectedEventId] = useState('')
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    eventService.getMyEvents().then(setMyEvents).catch(() => {
      toast.error('Erreur lors du chargement des événements')
    })
  }, [])

  const handleSelectEvent = async (eventId: string) => {
    setSelectedEventId(eventId)
    if (!eventId) return
    setLoading(true)
    try {
      const data = await registrationService.getEventRegistrations(eventId)
      setRegistrations(data)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors du chargement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des présences</h1>
        <p className="text-gray-600 mt-1">Consultez et gérez les inscriptions et présences</p>
      </div>

      <div className="mb-6">
        <Select
          label="Sélectionner un événement"
          value={selectedEventId}
          onChange={(e) => handleSelectEvent(e.target.value)}
          options={[
            { value: '', label: 'Choisir un événement...' },
            ...myEvents.map(e => ({ value: e.id, label: `${e.title} - ${new Date(e.startDate).toLocaleDateString('fr-FR')}` })),
          ]}
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : registrations.length > 0 ? (
        <AttendanceList registrations={registrations} />
      ) : selectedEventId && (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500">Aucune inscription pour cet événement</p>
          </div>
        </Card>
      )}
    </div>
  )
}