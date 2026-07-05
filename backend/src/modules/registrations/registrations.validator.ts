import { z } from 'zod'

export const createRegistrationSchema = z.object({
  eventId: z.string().uuid('ID événement invalide'),
})

export const registrationIdParamSchema = z.object({
  id: z.string().uuid('ID invalide'),
})

export const eventIdParamSchema = z.object({
  eventId: z.string().uuid('ID événement invalide'),
})
