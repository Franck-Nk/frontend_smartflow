import React, { useState, useEffect } from 'react'
import AttendanceList from '../../components/organizer/AttendanceList'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import Card from '../../components/common/Card'
import { registrationService } from '../../services/registration.service'
import { Registration } from '../../contexts/types'
import { eventService } from '../../services/event.service'
import { Event } from '../../contexts/types'
import { Select } from '../../components/common/Input'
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
    <div className="page-container">
      <PageHeader
        title="Gestion des présences"
        subtitle="Consultez et gérez les inscriptions et présences"
      />

      <div className="max-w-xl">
        <Select
          label="Sélectionner un événement"
          value={selectedEventId}
          onChange={(e) => handleSelectEvent(e.target.value)}
          options={[
            { value: '', label: 'Choisir un événement...' },
            ...myEvents.map(e => ({
              value: e.id,
              label: `${e.title} — ${new Date(e.startDate).toLocaleDateString('fr-FR')}`,
            })),
          ]}
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      ) : registrations.length > 0 ? (
        <AttendanceList registrations={registrations} />
      ) : selectedEventId ? (
        <Card hover={false} className="p-16 text-center">
          <p className="text-body text-ink-400">Aucune inscription pour cet événement</p>
        </Card>
      ) : null}
    </div>
  )
}
