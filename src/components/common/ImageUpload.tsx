import React, { useEffect, useRef, useState } from 'react'
import { ImagePlus, Link2, Upload, X } from 'lucide-react'
import { cn } from '../../utils/helpers'
import Input from './Input'
import Button from './Button'

type ImageMode = 'file' | 'url'

interface ImageUploadProps {
  value?: string
  onChange: (url: string) => void
  onFileSelect?: (file: File | null) => void
  error?: string
}

export default function ImageUpload({ value, onChange, onFileSelect, error }: ImageUploadProps) {
  const [mode, setMode] = useState<ImageMode>('file')
  const [preview, setPreview] = useState<string | null>(value || null)
  const [fileName, setFileName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (value && !fileName) {
      setPreview(value)
    }
  }, [value, fileName])

  const handleModeChange = (newMode: ImageMode) => {
    setMode(newMode)
    if (newMode === 'url') {
      onFileSelect?.(null)
      setFileName(null)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) return
    if (file.size > 5 * 1024 * 1024) return

    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    setFileName(file.name)
    onFileSelect?.(file)
    onChange('')
  }

  const clearImage = () => {
    setPreview(null)
    setFileName(null)
    onChange('')
    onFileSelect?.(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="space-y-4">
      <label className="block text-label text-ink-600">Image de l'événement (optionnel)</label>

      <div className="flex gap-2 p-1 bg-ink-100/80 rounded-sf-lg w-fit">
        {[
          { id: 'file' as const, label: 'Importer', icon: Upload },
          { id: 'url' as const, label: 'URL', icon: Link2 },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleModeChange(id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-sf text-label font-medium transition-all duration-200',
              mode === id ? 'bg-white text-ink shadow-soft' : 'text-ink-500 hover:text-ink'
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
            {label}
          </button>
        ))}
      </div>

      {mode === 'file' ? (
        <div className="space-y-4">
          {preview ? (
            <div className="relative rounded-sf-xl overflow-hidden border border-ink-200">
              <img src={preview} alt="Aperçu" className="w-full h-48 object-cover" />
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-3 right-3 p-2 rounded-sf bg-ink-900/70 text-white hover:bg-ink-900 transition-colors"
                aria-label="Supprimer l'image"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
              {fileName && (
                <div className="absolute bottom-0 left-0 right-0 px-4 py-2 bg-ink-900/60 text-caption text-white truncate">
                  {fileName}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={cn(
                'w-full flex flex-col items-center justify-center gap-3 p-10',
                'border-2 border-dashed border-ink-200 rounded-sf-xl',
                'hover:border-primary-300 hover:bg-primary-50/30 transition-all duration-200',
                error && 'border-danger-300'
              )}
            >
              <div className="p-3 rounded-full bg-primary-50 text-primary-600">
                <ImagePlus className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="text-center">
                <p className="text-label text-ink font-medium">Cliquez pour importer une image</p>
                <p className="text-caption text-ink-400 mt-1">JPG, PNG, WebP ou GIF — max 5 Mo</p>
              </div>
            </button>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={handleFileChange}
          />

          {preview && !fileName && value && (
            <p className="text-caption text-ink-400">Image actuelle conservée</p>
          )}

          {preview && fileName && (
            <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
              Changer l'image
            </Button>
          )}
        </div>
      ) : (
        <Input
          type="url"
          placeholder="https://exemple.com/image.jpg"
          value={value || ''}
          onChange={(e) => {
            onChange(e.target.value)
            setPreview(e.target.value || null)
            onFileSelect?.(null)
            setFileName(null)
          }}
          error={error}
        />
      )}

      {error && mode === 'file' && (
        <p className="text-caption text-danger-600">{error}</p>
      )}
    </div>
  )
}
