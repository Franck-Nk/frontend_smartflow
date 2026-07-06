import { z } from 'zod'
import { Role } from '@prisma/client'

export const registerSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  firstName: z.string().min(2, 'Prénom requis'),
  lastName: z.string().min(2, 'Nom requis'),
  role: z.enum([Role.ORGANIZER, Role.PARTICIPANT], {
    errorMap: () => ({ message: 'Rôle invalide' }),
  }),
  phoneNumber: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
})

export const updateProfileSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  phoneNumber: z.string().optional(),
  password: z.string().min(6).optional(),
})
