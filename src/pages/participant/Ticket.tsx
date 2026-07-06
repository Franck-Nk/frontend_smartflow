import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { registrationService } from '../../services/registration.service'
import { Registration } from '../../contexts/types'
import Button from '../../components/common/Button'
import Card, { CardFooter } from '../../components/common/Card'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import Badge from '../../components/common/Badge'
import QRCode from '../../components/common/QRCode'
import { getStatusColor } from '../../utils/helpers'
import { Calendar, MapPin, User } from 'lucide-react'
import { useGsapFadeIn } from '../../hooks/useGsap'

export default function Ticket() {
  const { registrationId } = useParams<{ registrationId: string }>()
  const navigate = useNavigate()
  const [registration, setRegistration] = React.useState<Registration | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const cardRef = useGsapFadeIn<HTMLDivElement>([registration?.id])

  React.useEffect(() => {
    const load = async () => {
      if (!registrationId) return
      try {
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
        <Spinner size="lg" />
      </div>
    )
  }

  if (!registration) {
    return (
      <div className="text-center py-20">
        <p className="text-body text-ink-500 mb-6">Billet introuvable</p>
        <Button onClick={() => navigate('/my-registrations')}>Mes inscriptions</Button>
      </div>
    )
  }

  return (
    <div className="page-container">
      <PageHeader title="Votre billet" />

      <div className="max-w-2xl mx-auto" ref={cardRef}>
        <Card hover={false}>
          <div className="p-8 lg:p-10">
            <div className="text-center mb-10">
              <h2 className="text-h2 font-heading text-ink">{registration.event?.title}</h2>
              <Badge className={`mt-4 ${getStatusColor(registration.status)}`}>
                {registration.status}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {[
                { icon: Calendar, label: 'Date', value: registration.event?.startDate ? new Date(registration.event.startDate).toLocaleString('fr-FR') : '' },
                { icon: MapPin, label: 'Lieu', value: registration.event?.location },
                { icon: User, label: 'Participant', value: registration.participantName },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="text-center p-5 bg-ink-50/80 rounded-sf-xl">
                  <Icon className="h-5 w-5 text-primary-600 mx-auto mb-2" strokeWidth={1.75} />
                  <p className="text-caption text-ink-400">{label}</p>
                  <p className="font-accent text-label text-ink font-medium mt-1">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-5 p-8 bg-white rounded-sf-xl border border-ink-100">
              <QRCode value={registration.qrCode} size={240} downloadable filename="mon-billet" />
              <p className="text-caption text-ink-500 text-center max-w-xs">
                Présentez ce QR Code à l'organisateur le jour de l'événement.
              </p>
            </div>
          </div>

          <CardFooter className="flex flex-col sm:flex-row justify-between gap-3">
            <Button variant="ghost" onClick={() => navigate('/my-registrations')}>
              Mes inscriptions
            </Button>
            <Button onClick={() => navigate('/catalog')}>Voir le catalogue</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
