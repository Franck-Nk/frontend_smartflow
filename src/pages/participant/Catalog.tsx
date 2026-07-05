import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useEvents } from '../../contexts/EventContext'
import { getStatusLabel, getStatusColor } from '../../utils/helpers'
import Button from '../../components/common/Button'

export default function ParticipantCatalog() {
  const { events, isLoading } = useEvents()
  const navigate = useNavigate()
  const [search, setSearch] = React.useState('')
  const [category, setCategory] = React.useState('')
  const [refresh, setRefresh] = React.useState(0)

  React.useEffect(() => {
    const params: any = { status: 'PUBLISHED' }
    if (search) params.search = search
    if (category) params.category = category
    import('../../contexts/EventContext').then(({ useEvents }) => {
      // force re-fetch via context key
    })
    // We use a simple approach: the EventContext fetch is triggered by App or parent
    ;(window as any).__smartflowRefresh = refresh
  }, [search, category, refresh])

  const filtered = Array.isArray(events)
    ? events.filter(e => {
        if (category && e.category !== category) return false
        if (search) {
          const q = search.toLowerCase()
          return e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)
        }
        return true
      })
    : []

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Catalogue des événements</h1>
        <p className="text-gray-600 mt-1">Découvrez et inscrivez-vous aux événements disponibles</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un événement..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Toutes les catégories</option>
            <option value="CONFERENCE">Conférence</option>
            <option value="WORKSHOP">Atelier</option>
            <option value="CONCERT">Concert</option>
            <option value="EXHIBITION">Exposition</option>
            <option value="SPORT">Sport</option>
            <option value="OTHER">Autre</option>
          </select>
          <Button onClick={() => setRefresh(c => c + 1)}>Actualiser</Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">Aucun événement disponible pour le moment</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((event) => (
            <div
              key={event.id}
              onClick={() => navigate(`/events/${event.id}`)}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
            >
              {event.imageUrl && (
                <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                    {getStatusLabel(event.status)}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">{event.category}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{event.title}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>📍 {event.location}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-sm text-gray-600">{new Date(event.startDate).toLocaleDateString('fr-FR')}</span>
                  <span className="text-sm font-medium text-primary-600">
                    {event.registeredCount}/{event.capacity} places
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
