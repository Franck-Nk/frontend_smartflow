import { z } from 'zod'
import { Role } from '@prisma/client'

export const updateUserSchema = z.object({
  role: z.nativeEnum(Role).optional(),
})

export const userIdParamSchema = z.object({
  id: z.string().uuid('ID invalide'),
})
