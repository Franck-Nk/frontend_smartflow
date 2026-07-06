import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEvents } from '../../contexts/EventContext'
import { registrationService } from '../../services/registration.service'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import { formatDate } from '../../utils/helpers'
import { Calendar, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'
import { useGsapFadeIn } from '../../hooks/useGsap'

export default function RegisterEvent() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentEvent, fetchEvent, isLoading } = useEvents()
  const [submitting, setSubmitting] = React.useState(false)
  const cardRef = useGsapFadeIn<HTMLDivElement>([currentEvent?.id])

  React.useEffect(() => {
    if (id) fetchEvent(id)
  }, [id, fetchEvent])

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
        <Spinner size="lg" />
      </div>
    )
  }

  const isFull = currentEvent.registeredCount >= currentEvent.capacity

  return (
    <div className="page-container">
      <PageHeader title="Inscription à l'événement" />

      <div ref={cardRef} className="max-w-2xl">
      <Card hover={false}>
        <div className="p-8">
          {isFull && (
            <div className="mb-6 p-4 bg-danger-50 border border-danger-100 rounded-sf-xl">
              <p className="text-body text-danger-700 font-medium">Désolé, cet événement est complet.</p>
            </div>
          )}

          {currentEvent.imageUrl && (
            <img
              src={currentEvent.imageUrl}
              alt={currentEvent.title}
              className="w-full h-52 object-cover rounded-sf-xl mb-8"
            />
          )}

          <h2 className="text-h2 font-heading text-ink mb-3">{currentEvent.title}</h2>
          <p className="text-body text-ink-500 mb-8">{currentEvent.description}</p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-body text-ink-600">
              <Calendar className="h-4 w-4 text-primary-500" strokeWidth={1.75} />
              <span>{formatDate(currentEvent.startDate)}</span>
            </div>
            <div className="flex items-center gap-3 text-body text-ink-600">
              <MapPin className="h-4 w-4 text-primary-500" strokeWidth={1.75} />
              <span>{currentEvent.location}</span>
            </div>
          </div>

          <div className="p-5 bg-primary-50/50 border border-primary-100 rounded-sf-xl mb-8">
            <p className="text-body text-ink-600">
              En vous inscrivant, vous recevrez un QR Code personnel pour accéder à l'événement.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button onClick={handleRegister} loading={submitting} disabled={isFull} size="lg">
              Confirmer l'inscription
            </Button>
            <Button variant="ghost" onClick={() => navigate(`/events/${currentEvent.id}`)}>
              Annuler
            </Button>
          </div>
        </div>
      </Card>
      </div>
    </div>
  )
}
