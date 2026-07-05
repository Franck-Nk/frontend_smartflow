import React from 'react'
import { Users, Calendar, Ticket, DollarSign, TrendingUp, TrendingDown } from 'lucide-react'
import { Stats } from '../../contexts/types'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import Card from '../common/Card'

interface AdminStatsProps {
  stats: Stats | null
}

export default function AdminStats({ stats }: AdminStatsProps) {
  if (!stats) return null

  const statsCards = [
    { label: 'Utilisateurs', value: stats.totalUsers, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Événements', value: stats.totalEvents, icon: Calendar, color: 'text-green-600 bg-green-50' },
    { label: 'Inscriptions', value: stats.totalRegistrations, icon: Ticket, color: 'text-purple-600 bg-purple-50' },
    { label: 'Revenus', value: `${stats.totalRevenue.toFixed(2)} €`, icon: DollarSign, color: 'text-yellow-600 bg-yellow-50' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => (
          <Card key={stat.label}>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Événements par status</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <span className="text-sm text-gray-600">Brouillons</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stats.eventsByStatus.draft}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-600">Publiés</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stats.eventsByStatus.published}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-600">Annulés</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stats.eventsByStatus.cancelled}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Top événements</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {stats.topEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-semibold">
                      {index + 1}
                    </div>
                    <span className="text-sm text-gray-700 truncate max-w-[200px]">{event.title}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{event.registrations}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Inscriptions par mois</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {stats.registrationsByMonth.map((item) => (
              <div key={item.month} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{item.count}</p>
                <p className="text-xs text-gray-500 mt-1">{format(new Date(2024, parseInt(item.month) - 1), 'MMM', { locale: fr })}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
