import { z } from 'zod'
import { EventCategory, EventStatus } from '@prisma/client'

export const eventsQuerySchema = z.object({
  status: z.nativeEnum(EventStatus).optional(),
  category: z.nativeEnum(EventCategory).optional(),
  search: z.string().optional(),
})

export const eventIdParamSchema = z.object({
  id: z.string().uuid('ID invalide'),
})

export const createEventSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  location: z.string().min(3),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  capacity: z.number().int().min(1),
  category: z.nativeEnum(EventCategory),
  status: z.nativeEnum(EventStatus),
  imageUrl: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => !val || val.startsWith('/uploads/') || z.string().url().safeParse(val).success,
      'URL ou chemin d\'image invalide'
    ),
})

export const updateEventSchema = createEventSchema.partial()
