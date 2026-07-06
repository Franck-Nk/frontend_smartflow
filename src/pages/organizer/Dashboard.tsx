import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Users, Ticket, CheckCircle, ArrowRight } from 'lucide-react'
import { useEvents } from '../../contexts/EventContext'
import Card, { CardHeader } from '../../components/common/Card'
import StatCard from '../../components/common/StatCard'
import PageHeader from '../../components/common/PageHeader'
import { useGsapStagger } from '../../hooks/useGsap'

const quickActions = [
  { href: '/organizer/create-event', icon: Calendar, title: 'Créer un événement', desc: 'Ajoutez un nouvel événement à votre catalogue', color: 'text-primary-600' },
  { href: '/organizer/my-events', icon: Calendar, title: 'Mes événements', desc: 'Gérez vos événements existants', color: 'text-accent-600' },
  { href: '/organizer/scan-qr', icon: Ticket, title: 'Scanner QR Code', desc: 'Validez les présences des participants', color: 'text-primary-700' },
  { href: '/organizer/attendance', icon: Users, title: 'Présences', desc: 'Consultez les listes de présence', color: 'text-accent-500' },
]

export default function OrganizerDashboard() {
  const { events, fetchMyEvents } = useEvents()
  const statsRef = useGsapStagger([events])
  const actionsRef = useGsapStagger([events])

  React.useEffect(() => {
    fetchMyEvents()
  }, [fetchMyEvents])

  const totalEvents = events.length
  const publishedEvents = events.filter(e => e.status === 'PUBLISHED').length
  const totalRegistrations = events.reduce((sum, e) => sum + e.registeredCount, 0)
  const availableSpots = events.reduce((sum, e) => sum + Math.max(0, e.capacity - e.registeredCount), 0)

  return (
    <div className="page-container">
      <PageHeader
        title="Tableau de bord organisateur"
        subtitle="Bienvenue sur votre espace de gestion"
      />

      <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total événements" value={totalEvents} icon={Calendar} iconClassName="bg-primary-50 text-primary-600" />
        <StatCard label="Publiés" value={publishedEvents} icon={CheckCircle} iconClassName="bg-success-50 text-success-600" />
        <StatCard label="Inscriptions" value={totalRegistrations} icon={Users} iconClassName="bg-accent-50 text-accent-600" />
        <StatCard label="Places disponibles" value={availableSpots} icon={Ticket} iconClassName="bg-primary-50 text-primary-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card hover={false}>
          <CardHeader title="Actions rapides" />
          <div ref={actionsRef} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.href}
                to={action.href}
                className="group block p-5 border border-ink-100 rounded-sf-xl hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-250 hover-lift"
              >
                <action.icon className={`h-7 w-7 ${action.color} mb-3`} strokeWidth={1.75} />
                <p className="font-heading text-label font-semibold text-ink">{action.title}</p>
                <p className="text-caption text-ink-500 mt-1.5">{action.desc}</p>
                <ArrowRight className="h-4 w-4 text-primary-500 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </Link>
            ))}
          </div>
        </Card>

        <Card hover={false}>
          <CardHeader title="Événements récents" />
          <div className="divide-y divide-ink-100">
            {events.slice(0, 5).map((event) => (
              <div key={event.id} className="px-6 py-4 flex items-center justify-between hover:bg-primary-50/20 transition-colors duration-150">
                <div>
                  <p className="text-label font-medium text-ink">{event.title}</p>
                  <p className="text-caption text-ink-400 mt-0.5">{event.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-label font-medium text-ink">
                    {new Date(event.startDate).toLocaleDateString('fr-FR')}
                  </p>
                  <p className="text-caption text-ink-400 font-accent">
                    {event.registeredCount}/{event.capacity}
                  </p>
                </div>
              </div>
            ))}
            {events.length === 0 && (
              <div className="px-6 py-12 text-center">
                <p className="text-body text-ink-400">Aucun événement pour le moment</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
