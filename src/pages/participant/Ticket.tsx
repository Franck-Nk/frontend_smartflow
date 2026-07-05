import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { registrationService } from '../../services/registration.service'
import { Registration } from '../../contexts/types'
import Button from '../../components/common/Button'
import QRCode from '../../components/common/QRCode'
import { formatDate, getStatusColor } from '../../utils/helpers'
import { Calendar, MapPin, User } from 'lucide-react'

export default function Ticket() {
  const { registrationId } = useParams<{ registrationId: string }>()
  const navigate = useNavigate()
  const [registration, setRegistration] = React.useState<Registration | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const load = async () => {
      if (!registrationId) return
      try {
        // Option: fetch all mine and find by id, or a dedicated endpoint
        const all = await registrationService.getMyRegistrations()
        const found = all.find((r) => r.id === registrationId)
        setRegistration(found || null)
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [registrationId])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!registration) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 mb-4">Billet introuvable</p>
        <Button onClick={() => navigate('/my-registrations')}>Mes inscriptions</Button>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Votre billet</h1>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">{registration.event?.title}</h2>
              <span className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(registration.status)}`}>
                {registration.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Calendar className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-medium text-gray-900">
                  {registration.event?.startDate ? new Date(registration.event.startDate).toLocaleString('fr-FR') : ''}
                </p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <MapPin className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Lieu</p>
                <p className="font-medium text-gray-900 text-sm">{registration.event?.location}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <User className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Participant</p>
                <p className="font-medium text-gray-900">{registration.participantName}</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <QRCode value={registration.qrCode} size={240} downloadable filename="mon-billet" />
              <p className="text-sm text-gray-500 text-center">
                Présentez ce QR Code à l'organisateur le jour de l'événement.
              </p>
            </div>
          </div>

          <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex justify-between">
            <Button variant="ghost" onClick={() => navigate('/my-registrations')}>
              Mes inscriptions
            </Button>
            <Button onClick={() => navigate('/catalog')}>Voir le catalogue</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
