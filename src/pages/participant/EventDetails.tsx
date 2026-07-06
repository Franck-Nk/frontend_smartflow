import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEvents } from '../../contexts/EventContext'
import { formatDate, getCategoryLabel } from '../../utils/helpers'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import Card from '../../components/common/Card'
import Spinner from '../../components/common/Spinner'
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react'
import { useGsapFadeIn } from '../../hooks/useGsap'

export default function EventDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentEvent, fetchEvent, isLoading } = useEvents()
  const contentRef = useGsapFadeIn<HTMLDivElement>([currentEvent?.id])

  React.useEffect(() => {
    if (id) fetchEvent(id)
  }, [id, fetchEvent])

  if (isLoading || !currentEvent) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  const isFull = currentEvent.registeredCount >= currentEvent.capacity

  return (
    <div ref={contentRef} className="page-container">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-label text-ink-500 hover:text-primary-600 transition-colors duration-200"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        Retour au catalogue
      </button>

      {currentEvent.imageUrl && (
        <div className="relative rounded-sf-2xl overflow-hidden h-80 shadow-soft-lg">
          <img
            src={currentEvent.imageUrl}
            alt={currentEvent.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
        </div>
      )}

      <Card hover={false}>
        <div className="p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
            <div>
              <Badge variant="primary" className="mb-4 capitalize">
                {getCategoryLabel(currentEvent.category)}
              </Badge>
              <h1 className="text-h1 font-heading text-ink">{currentEvent.title}</h1>
              <p className="text-subtitle text-ink-500 mt-3">
                Organisé par {currentEvent.organizerName}
              </p>
            </div>
            <Badge variant="success">Publié</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {[
              { icon: Calendar, label: 'Date et heure', value: formatDate(currentEvent.startDate) },
              { icon: MapPin, label: 'Lieu', value: currentEvent.location },
              { icon: Users, label: 'Places', value: `${currentEvent.registeredCount}/${currentEvent.capacity}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 p-5 bg-ink-50/80 rounded-sf-xl">
                <div className="p-2.5 rounded-sf-lg bg-primary-50 text-primary-600">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-caption text-ink-400">{label}</p>
                  <p className="text-label text-ink font-medium mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-10">
            <h2 className="text-h3 font-heading text-ink mb-4">Description</h2>
            <p className="text-body text-ink-600 leading-relaxed whitespace-pre-wrap">
              {currentEvent.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-8 border-t border-ink-100">
            <Button
              size="lg"
              disabled={isFull}
              onClick={() => navigate(`/events/register/${currentEvent.id}`)}
            >
              {isFull ? 'Complet' : "S'inscrire"}
            </Button>
            {isFull && (
              <span className="text-body text-danger-600">Toutes les places sont prises</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
