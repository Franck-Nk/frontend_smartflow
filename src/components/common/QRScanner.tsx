import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, CameraOff } from 'lucide-react'
import { cn } from '../../utils/helpers'
import Button from './Button'

interface QRScannerProps {
  onScan: (decodedText: string) => void
  onError?: (message: string) => void
  className?: string
}

export default function QRScanner({ onScan, onError, className }: QRScannerProps) {
  const reactId = useId()
  const scannerId = `qr-scanner-${reactId.replace(/:/g, '')}`
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const isStoppingRef = useRef(false)
  const scannedRef = useRef(false)
  const onScanRef = useRef(onScan)
  const [isActive, setIsActive] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)

  onScanRef.current = onScan

  const stopScanner = useCallback(async () => {
    if (isStoppingRef.current) return
    isStoppingRef.current = true

    const scanner = scannerRef.current
    scannerRef.current = null

    if (scanner) {
      try {
        if (scanner.isScanning) {
          await scanner.stop()
        }
      } catch {
        // ignore — camera may already be stopped
      }
      try {
        scanner.clear()
      } catch {
        // ignore — DOM may already be cleared
      }
    }

    setIsActive(false)
    isStoppingRef.current = false
  }, [])

  const startScanner = async () => {
    if (isStarting || isActive) return
    setIsStarting(true)
    setCameraError(null)
    scannedRef.current = false

    try {
      await stopScanner()

      const cameras = await Html5Qrcode.getCameras()
      if (!cameras.length) {
        throw new Error('NotFoundError: Aucune caméra détectée')
      }

      const backCamera = cameras.find((c) => /back|rear|environment/i.test(c.label))
      const cameraId = backCamera?.id ?? cameras[0].id

      const scanner = new Html5Qrcode(scannerId, { verbose: false })
      scannerRef.current = scanner

      await scanner.start(
        cameraId,
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1,
        },
        async (decodedText) => {
          if (scannedRef.current) return
          scannedRef.current = true
          await stopScanner()
          onScanRef.current(decodedText)
        },
        () => {
          // échec de lecture par frame — ignoré
        }
      )

      setIsActive(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible d\'accéder à la caméra'
      setCameraError(message)
      onError?.(message)
      await stopScanner()
    } finally {
      setIsStarting(false)
    }
  }

  useEffect(() => {
    return () => {
      void stopScanner()
    }
  }, [stopScanner])

  return (
    <div className={cn('space-y-4', className)}>
      <div className="relative overflow-hidden rounded-sf-xl border border-ink-200 bg-ink-900 min-h-[280px]">
        {/* Conteneur dédié à html5-qrcode — ne jamais y mettre d'enfants React */}
        <div id={scannerId} className="w-full min-h-[280px]" />

        {/* Overlay React en sibling, pas à l'intérieur du conteneur scanner */}
        {!isActive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center pointer-events-none">
            <div className="p-4 rounded-full bg-white/10">
              <Camera className="h-8 w-8 text-white/70" strokeWidth={1.75} />
            </div>
            <p className="text-body text-white/70 max-w-xs">
              Activez votre webcam pour scanner le QR Code d'un participant
            </p>
          </div>
        )}

        {isActive && (
          <div className="absolute inset-0 pointer-events-none border-2 border-primary-500/40 rounded-sf-xl m-8" />
        )}
      </div>

      {cameraError && (
        <p className="text-caption text-danger-600 bg-danger-50 border border-danger-100 rounded-sf-lg px-4 py-3">
          {cameraError.includes('NotAllowed') || cameraError.includes('Permission')
            ? 'Accès à la caméra refusé. Autorisez la caméra dans votre navigateur.'
            : cameraError.includes('NotFound')
              ? 'Aucune caméra détectée sur cet appareil.'
              : cameraError}
        </p>
      )}

      <div className="flex justify-center">
        {isActive ? (
          <Button variant="outline" onClick={() => void stopScanner()}>
            <CameraOff className="h-4 w-4" strokeWidth={1.75} />
            Arrêter la caméra
          </Button>
        ) : (
          <Button onClick={() => void startScanner()} loading={isStarting}>
            <Camera className="h-4 w-4" strokeWidth={1.75} />
            Activer la caméra
          </Button>
        )}
      </div>
    </div>
  )
}
