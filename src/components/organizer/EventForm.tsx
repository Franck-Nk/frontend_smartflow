import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Event } from '../../contexts/types'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../common/Button'
import Input, { Select, Textarea } from '../common/Input'
import ImageUpload from '../common/ImageUpload'
import Card from '../common/Card'
import { eventService } from '../../services/event.service'

const imageUrlSchema = z
  .string()
  .optional()
  .or(z.literal(''))
  .refine(
    (val) => !val || val.startsWith('/uploads/') || z.string().url().safeParse(val).success,
    'URL invalide'
  )

const eventSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  location: z.string().min(3, 'Le lieu est requis'),
  startDate: z.string().min(1, 'La date de début est requise'),
  endDate: z.string().min(1, 'La date de fin est requise'),
  capacity: z.number().min(1, 'La capacité doit être supérieure à 0'),
  category: z.string().min(1, 'La catégorie est requise'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'CANCELLED']),
  imageUrl: imageUrlSchema,
}).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
  message: 'La date de fin doit être après la date de début',
  path: ['endDate'],
})

type EventFormData = z.infer<typeof eventSchema>

interface EventFormProps {
  initialData?: Event
  onSubmit: (data: Omit<Event, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'createdAt'>) => Promise<void>
  isLoading?: boolean
}

export default function EventForm({ initialData, onSubmit, isLoading }: EventFormProps) {
  const navigate = useNavigate()
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: initialData ? {
      title: initialData.title,
      description: initialData.description,
      location: initialData.location,
      startDate: initialData.startDate.slice(0, 16),
      endDate: initialData.endDate.slice(0, 16),
      capacity: initialData.capacity,
      category: initialData.category,
      status: initialData.status,
      imageUrl: initialData.imageUrl || '',
    } : undefined,
  })

  const imageUrl = watch('imageUrl')

  const categories = [
    { value: 'CONFERENCE', label: 'Conférence' },
    { value: 'WORKSHOP', label: 'Atelier' },
    { value: 'CONCERT', label: 'Concert' },
    { value: 'EXHIBITION', label: 'Exposition' },
    { value: 'SPORT', label: 'Sport' },
    { value: 'OTHER', label: 'Autre' },
  ]

  const handleFormSubmit = async (data: EventFormData) => {
    let finalImageUrl = data.imageUrl || undefined

    if (imageFile) {
      setIsUploading(true)
      try {
        finalImageUrl = await eventService.uploadImage(imageFile)
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Erreur lors de l\'upload de l\'image')
        setIsUploading(false)
        return
      }
      setIsUploading(false)
    }

    await onSubmit({
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
      capacity: data.capacity,
      category: data.category,
      status: data.status,
      imageUrl: finalImageUrl,
    })
  }

  return (
    <Card hover={false}>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Titre de l'événement"
            error={errors.title?.message}
            {...register('title')}
            placeholder="Conférence annuelle Tech"
          />
          <Select
            label="Catégorie"
            error={errors.category?.message}
            options={categories}
            {...register('category')}
          />
        </div>

        <Textarea
          label="Description"
          error={errors.description?.message}
          rows={4}
          placeholder="Décrivez votre événement..."
          {...register('description')}
        />

        <Input
          label="Lieu"
          error={errors.location?.message}
          {...register('location')}
          placeholder="Paris, France"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Date et heure de début"
            type="datetime-local"
            error={errors.startDate?.message}
            {...register('startDate')}
          />
          <Input
            label="Date et heure de fin"
            type="datetime-local"
            error={errors.endDate?.message}
            {...register('endDate')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Capacité"
            type="number"
            error={errors.capacity?.message}
            {...register('capacity', { valueAsNumber: true })}
            placeholder="100"
          />
          <Select
            label="Statut"
            error={errors.status?.message}
            options={[
              { value: 'DRAFT', label: 'Brouillon' },
              { value: 'PUBLISHED', label: 'Publié' },
              { value: 'CANCELLED', label: 'Annulé' },
            ]}
            {...register('status')}
          />
        </div>

        <ImageUpload
          value={imageUrl}
          onChange={(url) => setValue('imageUrl', url, { shouldValidate: true })}
          onFileSelect={setImageFile}
          error={errors.imageUrl?.message}
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-ink-100">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
            Annuler
          </Button>
          <Button type="submit" loading={isSubmitting || isLoading || isUploading}>
            {initialData ? 'Mettre à jour' : 'Créer l\'événement'}
          </Button>
        </div>
      </form>
    </Card>
  )
}
