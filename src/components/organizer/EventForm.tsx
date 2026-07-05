import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Event } from '../../contexts/types'
import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import Input, { Select } from '../common/Input'

const eventSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  location: z.string().min(3, 'Le lieu est requis'),
  startDate: z.string().min(1, 'La date de début est requise'),
  endDate: z.string().min(1, 'La date de fin est requise'),
  capacity: z.number().min(1, 'La capacité doit être supérieure à 0'),
  category: z.string().min(1, 'La catégorie est requise'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'CANCELLED']),
  imageUrl: z.string().url('URL invalide').optional().or(z.literal('')),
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
  const {
    register,
    handleSubmit,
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

  const categories = [
    { value: 'CONFERENCE', label: 'Conférence' },
    { value: 'WORKSHOP', label: 'Atelier' },
    { value: 'CONCERT', label: 'Concert' },
    { value: 'EXHIBITION', label: 'Exposition' },
    { value: 'SPORT', label: 'Sport' },
    { value: 'OTHER', label: 'Autre' },
  ]

  const handleFormSubmit = async (data: EventFormData) => {
    await onSubmit({
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
      capacity: data.capacity,
      category: data.category,
      status: data.status,
      imageUrl: data.imageUrl || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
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

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          {...register('description')}
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Décrivez votre événement..."
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>

      <div>
        <Input
          label="Lieu"
          error={errors.location?.message}
          {...register('location')}
          placeholder="Paris, France"
        />
      </div>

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
          label="Status"
          error={errors.status?.message}
          options={[
            { value: 'DRAFT', label: 'Brouillon' },
            { value: 'PUBLISHED', label: 'Publié' },
            { value: 'CANCELLED', label: 'Annulé' },
          ]}
          {...register('status')}
        />
      </div>

      <Input
        label="URL de l'image (optionnel)"
        error={errors.imageUrl?.message}
        {...register('imageUrl')}
        placeholder="https://exemple.com/image.jpg"
      />

      <div className="flex items-center justify-end gap-3">
        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
          Annuler
        </Button>
        <Button type="submit" loading={isSubmitting || isLoading}>
          {initialData ? 'Mettre à jour' : 'Créer l\'événement'}
        </Button>
      </div>
    </form>
  )
}