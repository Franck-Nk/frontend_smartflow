import React, { useCallback, useState } from 'react'
import Modal from '../common/Modal'
import { attendanceService } from '../../services/attendance.service'
import { Registration } from '../../contexts/types'
import { CheckCircle, XCircle, UserCheck, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import Card from '../common/Card'
import Button from '../common/Button'

export default function ScanQR() {
  const [qrCode, setQrCode] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [registration, setRegistration] = useState<Registration | null>(null)
  const [isValidating, setIsValidating] = useState(false)

  const handleScan = useCallback(async () => {
    if (!qrCode.trim()) return
    try {
      const data = await attendanceService.validate(qrCode.trim())
      setRegistration(data)
      setIsModalOpen(true)
      toast.success(`Présence validée pour ${data.participantName}`)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'QR Code invalide')
      setRegistration(null)
      setIsModalOpen(true)
    }
  }, [qrCode])

  const resetScanner = () => {
    setQrCode('')
    setRegistration(null)
    setIsModalOpen(false)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Valider une présence</h1>
        <p className="text-gray-600 mt-1">Entrez le QR Code d'un participant pour valider sa présence</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">QR Code</label>
              <textarea
                value={qrCode}
                onChange={(e) => setQrCode(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows={3}
                placeholder="Collez le contenu du QR Code ici..."
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleScan}>Valider</Button>
            </div>
          </div>
        </Card>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); resetScanner() }} title="Résultat de la validation">
        {registration ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <p className="font-medium text-green-900">Présence validée</p>
                <p className="text-sm text-green-700">Participant reconnu avec succès</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <UserCheck className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Participant</p>
                  <p className="font-medium text-gray-900">{registration.participantName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Événement</p>
                  <p className="font-medium text-gray-900">{registration.event?.title}</p>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => { setIsModalOpen(false); resetScanner() }}>OK</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
              <div>
                <p className="font-medium text-red-900">QR Code invalide</p>
                <p className="text-sm text-red-700">Ce QR Code n'est pas reconnu</p>
              </div>
            </div>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => { setIsModalOpen(false); resetScanner() }}>Réessayer</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
