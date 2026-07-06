import React from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Download } from 'lucide-react'
import { cn } from '../../utils/helpers'

interface QRCodeProps {
  value: string
  size?: number
  className?: string
  downloadable?: boolean
  filename?: string
}

export default function QRCode({ value, size = 256, className, downloadable = false, filename = 'qrcode' }: QRCodeProps) {
  const handleDownload = () => {
    const svg = document.querySelector('.qr-code-svg') as SVGSVGElement | null
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([svgData], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${filename}.svg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className={cn('inline-flex flex-col items-center gap-4', className)}>
      <div className="p-5 bg-white rounded-sf-xl shadow-soft border border-ink-100">
        <QRCodeSVG
          value={value}
          size={size}
          level="H"
          className="qr-code-svg"
          fgColor="#0F0F11"
        />
      </div>
      {downloadable && (
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 text-label text-primary-600 hover:text-primary-700 transition-colors duration-200"
        >
          <Download className="h-4 w-4" strokeWidth={1.75} />
          Télécharger
        </button>
      )}
    </div>
  )
}
