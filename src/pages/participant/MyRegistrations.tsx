import React from 'react'
import { useNavigate } from 'react-router-dom'
import { registrationService } from '../../services/registration.service'
import { Registration } from '../../contexts/types'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import { getStatusLabel, getStatusColor } from '../../utils/helpers'
import { Calendar, MapPin } from 'lucide-react'

export default function MyRegistrations() {
  const navigate = useNavigate()
  const [registrations, setRegistrations] = React.useState<Registration[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Mes inscriptions</h1>
        <p className="text-gray-600 mt-1">Consultez et gérez vos inscriptions</p>
      </div>

      {registrations.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">Vous n'êtes inscrit à aucun événement</p>
          <Button onClick={() => navigate('/catalog')}>Voir le catalogue</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => (
            <Card key={reg.id}>
              <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(reg.status)}`}>
                      {getStatusLabel(reg.status)}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {reg.event?.title}
                  </h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{reg.event?.startDate ? new Date(reg.event.startDate).toLocaleString('fr-FR') : ''}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{reg.event?.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="ghost" onClick={() => navigate(`/ticket/${reg.id}`)}>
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
