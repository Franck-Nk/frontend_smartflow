import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '../../utils/helpers'
import { animateModalIn, animateModalOut } from '../../hooks/useGsap'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export default function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => {
        if (overlayRef.current && panelRef.current) {
          animateModalIn(overlayRef.current, panelRef.current)
        }
      })
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleClose = () => {
    if (overlayRef.current && panelRef.current) {
      animateModalOut(overlayRef.current, panelRef.current, onClose)
    } else {
      onClose()
    }
  }

  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          ref={overlayRef}
          className="fixed inset-0 bg-ink-900/40 backdrop-blur-sm"
          onClick={handleClose}
        />
        <div
          ref={panelRef}
          className={cn(
            'relative glass-card shadow-soft-lg w-full',
            sizes[size]
          )}
        >
          {title && (
            <div className="flex items-center justify-between px-6 py-5 border-b border-ink-100/80">
              <h3 className="text-h3 font-heading text-ink">{title}</h3>
              <button
                onClick={handleClose}
                className="p-2 rounded-sf text-ink-400 hover:text-ink-600 hover:bg-ink-100 transition-colors duration-200"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          )}
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
