import React from 'react'
import { Calendar, Users, Ticket, CheckCircle } from 'lucide-react'
import { useEvents } from '../../contexts/EventContext'
import Card from '../../components/common/Card'

export default function OrganizerDashboard() {
  const { events, fetchMyEvents } = useEvents()

  React.useEffect(() => {
    fetchMyEvents()
  }, [fetchMyEvents])

  const totalEvents = events.length
  const publishedEvents = events.filter(e => e.status === 'PUBLISHED').length
  const totalRegistrations = events.reduce((sum, e) => sum + e.registeredCount, 0)
  const availableSpots = events.reduce((sum, e) => sum + Math.max(0, e.capacity - e.registeredCount), 0)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord organisateur</h1>
        <p className="text-gray-600 mt-1">Bienvenue sur votre espace de gestion</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total événements</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalEvents}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                <Calendar className="h-6 w-6" />
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Publiés</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{publishedEvents}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50 text-green-600">
                <CheckCircle className="h-6 w-6" />
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Inscriptions</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalRegistrations}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50 text-purple-600">
                <Users className="h-6 w-6" />
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Places disponibles</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{availableSpots}</p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-50 text-yellow-600">
                <Ticket className="h-6 w-6" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Actions rapides</h3>
          </div>
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="/organizer/create-event" className="block p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
              <Calendar className="h-8 w-8 text-primary-600 mb-2" />
              <p className="font-medium text-gray-900">Créer un événement</p>
              <p className="text-sm text-gray-500 mt-1">Ajoutez un nouvel événement à votre catalogue</p>
            </a>
            <a href="/organizer/my-events" className="block p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
              <Calendar className="h-8 w-8 text-green-600 mb-2" />
              <p className="font-medium text-gray-900">Mes événements</p>
              <p className="text-sm text-gray-500 mt-1">Gérez vos événements existants</p>
            </a>
            <a href="/organizer/scan-qr" className="block p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
              <Ticket className="h-8 w-8 text-purple-600 mb-2" />
              <p className="font-medium text-gray-900">Scanner QR Code</p>
              <p className="text-sm text-gray-500 mt-1">Validez les présences des participants</p>
            </a>
            <a href="/organizer/attendance" className="block p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
              <Users className="h-8 w-8 text-yellow-600 mb-2" />
              <p className="font-medium text-gray-900">Présences</p>
              <p className="text-sm text-gray-500 mt-1">Consultez les listes de présence</p>
            </a>
          </div>
        </Card>

        <Card>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Événements récents</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {events.slice(0, 5).map((event) => (
              <div key={event.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                <div>
                  <p className="text-sm font-medium text-gray-900">{event.title}</p>
                  <p className="text-xs text-gray-500">{event.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{new Date(event.startDate).toLocaleDateString('fr-FR')}</p>
                  <p className="text-xs text-gray-500">{event.registeredCount}/{event.capacity}</p>
                </div>
              </div>
            ))}
            {events.length === 0 && (
              <div className="px-6 py-8 text-center">
                <p className="text-gray-500">Aucun événement pour le moment</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}