import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEvents } from '../../contexts/EventContext'
import { formatDate } from '../../utils/helpers'
import Button from '../../components/common/Button'
import { Calendar, MapPin, Users } from 'lucide-react'

export default function EventDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentEvent, fetchEvent, isLoading } = useEvents()

  React.useEffect(() => {
    if (id) fetchEvent(id)
  }, [id])

  if (isLoading || !currentEvent) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const isFull = currentEvent.registeredCount >= currentEvent.capacity

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
      >
        ← Retour au catalogue
      </button>

      {currentEvent.imageUrl && (
        <img
          src={currentEvent.imageUrl}
          alt={currentEvent.title}
          className="w-full h-80 object-cover rounded-xl mb-8"
        />
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize mb-3 inline-block">
                {currentEvent.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-900">{currentEvent.title}</h1>
              <p className="text-gray-600 mt-2 text-lg">Organisé par {currentEvent.organizerName}</p>
            </div>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              Publié
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Calendar className="h-6 w-6 text-primary-600" />
              <div>
                <p className="text-sm text-gray-500">Date et heure</p>
                <p className="font-medium text-gray-900">{formatDate(currentEvent.startDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <MapPin className="h-6 w-6 text-primary-600" />
              <div>
                <p className="text-sm text-gray-500">Lieu</p>
                <p className="font-medium text-gray-900">{currentEvent.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Users className="h-6 w-6 text-primary-600" />
              <div>
                <p className="text-sm text-gray-500">Places</p>
                <p className="font-medium text-gray-900">
                  {currentEvent.registeredCount}/{currentEvent.capacity}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{currentEvent.description}</p>
          </div>

          <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
            <Button
              size="lg"
              disabled={isFull}
              onClick={() => navigate(`/events/register/${currentEvent.id}`)}
            >
              {isFull ? 'Complet' : "S'inscrire"}
            </Button>
            {isFull && (
              <span className="text-sm text-red-600">Toutes les places sont prises</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
