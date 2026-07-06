import React from 'react'
import { Users, Calendar, Ticket, DollarSign } from 'lucide-react'
import { Stats } from '../../contexts/types'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import Card, { CardHeader, CardBody } from '../common/Card'
import StatCard from '../common/StatCard'
import { useGsapStagger } from '../../hooks/useGsap'

interface AdminStatsProps {
  stats: Stats | null
}

export default function AdminStats({ stats }: AdminStatsProps) {
  const gridRef = useGsapStagger([stats])

  if (!stats) return null

  const statsCards = [
    { label: 'Utilisateurs', value: stats.totalUsers, icon: Users, iconClassName: 'bg-primary-50 text-primary-600' },
    { label: 'Événements', value: stats.totalEvents, icon: Calendar, iconClassName: 'bg-accent-50 text-accent-600' },
    { label: 'Inscriptions', value: stats.totalRegistrations, icon: Ticket, iconClassName: 'bg-primary-50 text-primary-700' },
    { label: 'Revenus', value: `${stats.totalRevenue.toFixed(2)} €`, icon: DollarSign, iconClassName: 'bg-success-50 text-success-600' },
  ]

  return (
    <div className="space-y-8">
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card hover={false}>
          <CardHeader title="Événements par statut" />
          <CardBody>
            <div className="space-y-5">
              {[
                { label: 'Brouillons', count: stats.eventsByStatus.draft, color: 'bg-ink-400' },
                { label: 'Publiés', count: stats.eventsByStatus.published, color: 'bg-success-500' },
                { label: 'Annulés', count: stats.eventsByStatus.cancelled, color: 'bg-danger-500' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    <span className="text-body text-ink-500">{item.label}</span>
                  </div>
                  <span className="font-accent text-label font-semibold text-ink">{item.count}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card hover={false}>
          <CardHeader title="Top événements" />
          <CardBody>
            <div className="space-y-4">
              {stats.topEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center text-caption font-semibold font-accent">
                      {index + 1}
                    </div>
                    <span className="text-body text-ink-600 truncate max-w-[200px]">{event.title}</span>
                  </div>
                  <span className="font-accent text-label font-semibold text-ink">{event.registrations}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <Card hover={false}>
        <CardHeader title="Inscriptions par mois" />
        <CardBody>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {stats.registrationsByMonth.map((item) => (
              <div key={item.month} className="text-center p-5 bg-ink-50/80 rounded-sf-xl hover:bg-primary-50/50 transition-colors duration-200">
                <p className="font-accent text-2xl font-bold text-ink">{item.count}</p>
                <p className="text-caption text-ink-400 mt-1">
                  {format(new Date(2024, parseInt(item.month) - 1), 'MMM', { locale: fr })}
                </p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
