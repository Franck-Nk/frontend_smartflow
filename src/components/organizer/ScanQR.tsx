import React, { useCallback, useState } from 'react'
import Modal from '../common/Modal'
import { attendanceService } from '../../services/attendance.service'
import { Registration } from '../../contexts/types'
import { CheckCircle, XCircle, UserCheck, Calendar, Keyboard, Camera } from 'lucide-react'
import toast from 'react-hot-toast'
import Card from '../common/Card'
import Button from '../common/Button'
import PageHeader from '../common/PageHeader'
import QRScanner from '../common/QRScanner'
import { Textarea } from '../common/Input'
import { useGsapFadeIn } from '../../hooks/useGsap'
import { cn } from '../../utils/helpers'

type ScanMode = 'camera' | 'manual'

export default function ScanQR() {
  const [mode, setMode] = useState<ScanMode>('camera')
  const [qrCode, setQrCode] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [registration, setRegistration] = useState<Registration | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const cardRef = useGsapFadeIn<HTMLDivElement>()

  const validateQr = useCallback(async (code: string) => {
    if (!code.trim() || isValidating) return
    setIsValidating(true)
    try {
      const data = await attendanceService.validate(code.trim())
      setRegistration(data)
      setIsModalOpen(true)
      toast.success(`Présence validée pour ${data.participantName}`)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'QR Code invalide')
      setRegistration(null)
      setIsModalOpen(true)
    } finally {
      setIsValidating(false)
    }
  }, [isValidating])

  const handleManualScan = () => validateQr(qrCode)

  const resetScanner = () => {
    setQrCode('')
    setRegistration(null)
    setIsModalOpen(false)
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Valider une présence"
        subtitle="Scannez le QR Code d'un participant avec votre caméra ou saisissez-le manuellement"
      />

      <div ref={cardRef} className="max-w-2xl mx-auto">
        <Card hover={false}>
          <div className="p-8 space-y-6">
            <div className="flex gap-2 p-1 bg-ink-100/80 rounded-sf-lg">
              {[
                { id: 'camera' as const, label: 'Caméra', icon: Camera },
                { id: 'manual' as const, label: 'Saisie manuelle', icon: Keyboard },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-sf text-label font-medium transition-all duration-200',
                    mode === id
                      ? 'bg-white text-ink shadow-soft'
                      : 'text-ink-500 hover:text-ink'
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                  {label}
                </button>
              ))}
            </div>

            {mode === 'camera' ? (
              <QRScanner
                onScan={(text) => validateQr(text)}
                onError={(msg) => toast.error(msg)}
              />
            ) : (
              <div className="space-y-4">
                <Textarea
                  label="QR Code"
                  value={qrCode}
                  onChange={(e) => setQrCode(e.target.value)}
                  rows={3}
                  placeholder="Collez le contenu du QR Code ici..."
                />
                <div className="flex justify-end">
                  <Button onClick={handleManualScan} loading={isValidating} size="lg">
                    Valider
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); resetScanner() }} title="Résultat de la validation">
        {registration ? (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-5 bg-success-50 border border-success-100 rounded-sf-xl">
              <CheckCircle className="h-6 w-6 text-success-600 flex-shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-label font-semibold text-success-800">Présence validée</p>
                <p className="text-caption text-success-700 mt-0.5">Participant reconnu avec succès</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <UserCheck className="h-5 w-5 text-ink-400" strokeWidth={1.75} />
                <div>
                  <p className="text-caption text-ink-400">Participant</p>
                  <p className="text-label font-medium text-ink">{registration.participantName}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Calendar className="h-5 w-5 text-ink-400" strokeWidth={1.75} />
                <div>
                  <p className="text-caption text-ink-400">Événement</p>
                  <p className="text-label font-medium text-ink">{registration.event?.title}</p>
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={() => { setIsModalOpen(false); resetScanner() }}>OK</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-5 bg-danger-50 border border-danger-100 rounded-sf-xl">
              <XCircle className="h-6 w-6 text-danger-600 flex-shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-label font-semibold text-danger-800">QR Code invalide</p>
                <p className="text-caption text-danger-700 mt-0.5">Ce QR Code n'est pas reconnu</p>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <Button variant="ghost" onClick={() => { setIsModalOpen(false); resetScanner() }}>Réessayer</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
