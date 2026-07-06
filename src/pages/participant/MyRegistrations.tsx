import React from 'react'
import { useNavigate } from 'react-router-dom'
import { registrationService } from '../../services/registration.service'
import { Registration } from '../../contexts/types'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import Badge from '../../components/common/Badge'
import { getStatusLabel, getStatusColor } from '../../utils/helpers'
import { Calendar, MapPin } from 'lucide-react'
import { useGsapStagger } from '../../hooks/useGsap'

export default function MyRegistrations() {
  const navigate = useNavigate()
  const [registrations, setRegistrations] = React.useState<Registration[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const listRef = useGsapStagger([registrations, isLoading])

  React.useEffect(() => {
    const load = async () => {
      try {
        const data = await registrationService.getMyRegistrations()
        setRegistrations(data)
      } catch (error: any) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  const handleCancel = async (registrationId: string) => {
    if (!window.confirm('Voulez-vous annuler votre inscription ?')) return
    try {
      await registrationService.cancel(registrationId)
      setRegistrations(prev => prev.filter(r => r.id !== registrationId))
    } catch (error: any) {
      console.error(error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Mes inscriptions"
        subtitle="Consultez et gérez vos inscriptions"
      />

      {registrations.length === 0 ? (
        <Card className="p-16 text-center" hover={false}>
          <Calendar className="h-12 w-12 text-ink-300 mx-auto mb-5" strokeWidth={1.5} />
          <p className="text-body text-ink-500 mb-6">Vous n'êtes inscrit à aucun événement</p>
          <Button onClick={() => navigate('/catalog')}>Voir le catalogue</Button>
        </Card>
      ) : (
        <div ref={listRef} className="space-y-4">
          {registrations.map((reg) => (
            <Card key={reg.id} hover={false}>
              <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <Badge className={`mb-3 ${getStatusColor(reg.status)}`}>
                    {getStatusLabel(reg.status)}
                  </Badge>
                  <h3 className="text-h3 font-heading text-ink">
                    {reg.event?.title}
                  </h3>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2.5 text-body text-ink-500">
                      <Calendar className="h-4 w-4 text-primary-500" strokeWidth={1.75} />
                      <span>{reg.event?.startDate ? new Date(reg.event.startDate).toLocaleString('fr-FR') : ''}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-body text-ink-500">
                      <MapPin className="h-4 w-4 text-primary-500" strokeWidth={1.75} />
                      <span>{reg.event?.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" onClick={() => navigate(`/ticket/${reg.id}`)}>
                    Voir le billet
                  </Button>
                  {reg.status !== 'CANCELLED' && reg.status !== 'ATTENDED' && (
                    <Button variant="danger" onClick={() => handleCancel(reg.id)}>
                      Annuler
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
