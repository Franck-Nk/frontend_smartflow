import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useEvents } from '../../contexts/EventContext'
import Button from '../../components/common/Button'
import EventCard from '../../components/common/EventCard'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import Card from '../../components/common/Card'
import { useGsapStagger } from '../../hooks/useGsap'

export default function ParticipantCatalog() {
  const { events, isLoading, fetchEvents } = useEvents()
  const navigate = useNavigate()
  const [search, setSearch] = React.useState('')
  const [category, setCategory] = React.useState('')
  const gridRef = useGsapStagger([events, isLoading])

  React.useEffect(() => {
    const params: { status?: string; category?: string; search?: string } = { status: 'PUBLISHED' }
    if (search) params.search = search
    if (category) params.category = category
    fetchEvents(params)
  }, [search, category, fetchEvents])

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
    <div className="page-container">
      <PageHeader
        title="Catalogue des événements"
        subtitle="Découvrez et inscrivez-vous aux événements disponibles"
      />

      <Card className="!p-0" hover={false}>
        <div className="p-5">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-400" strokeWidth={1.75} />
              <input
                type="text"
                placeholder="Rechercher un événement..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-premium pl-12"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-premium sm:w-56"
            >
              <option value="">Toutes les catégories</option>
              <option value="CONFERENCE">Conférence</option>
              <option value="WORKSHOP">Atelier</option>
              <option value="CONCERT">Concert</option>
              <option value="EXHIBITION">Exposition</option>
              <option value="SPORT">Sport</option>
              <option value="OTHER">Autre</option>
            </select>
            <Button
              variant="outline"
              onClick={() => fetchEvents({ status: 'PUBLISHED', ...(search && { search }), ...(category && { category }) })}
            >
              Actualiser
            </Button>
          </div>
        </div>
      </Card>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-body text-ink-400">Aucun événement disponible pour le moment</p>
        </div>
      ) : (
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onClick={() => navigate(`/events/${event.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
