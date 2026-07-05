import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEvents } from '../../contexts/EventContext'
import { registrationService } from '../../services/registration.service'
import Button from '../../components/common/Button'
import { formatDate } from '../../utils/helpers'
import { Calendar, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'

export default function RegisterEvent() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentEvent, fetchEvent, isLoading } = useEvents()
  const [submitting, setSubmitting] = React.useState(false)

  React.useEffect(() => {
    if (id) fetchEvent(id)
  }, [id])

  const handleRegister = async () => {
    if (!id) return
    setSubmitting(true)
    try {
      const registration = await registrationService.register(id)
      toast.success('Inscription réussie !')
      navigate(`/ticket/${registration.id}`)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de l\'inscription')
    } finally {
      setSubmitting(false)
    }
  }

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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Inscription à l'événement</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden max-w-2xl">
        <div className="p-8">
          {isFull && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 font-medium">Désolé, cet événement est complet.</p>
            </div>
          )}

          {currentEvent.imageUrl && (
            <img
              src={currentEvent.imageUrl}
              alt={currentEvent.title}
              className="w-full h-48 object-cover rounded-lg mb-6"
            />
          )}

          <h2 className="text-xl font-semibold text-gray-900 mb-2">{currentEvent.title}</h2>
          <p className="text-gray-600 mb-6">{currentEvent.description}</p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(currentEvent.startDate)}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{currentEvent.location}</span>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg mb-8">
            <p className="text-sm text-gray-600">
              En vous inscrivant, vous recevrez un QR Code personnel pour accéder à l'événement.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button onClick={handleRegister} loading={submitting} disabled={isFull}>
              Confirmer l'inscription
            </Button>
            <Button variant="ghost" onClick={() => navigate(`/events/${currentEvent.id}`)}>
              Annuler
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
