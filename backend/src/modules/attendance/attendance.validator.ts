import { z } from 'zod'

export const validateQrSchema = z.object({
  qrCode: z.string().min(1, 'QR Code requis'),
})

export const eventIdParamSchema = z.object({
  eventId: z.string().uuid('ID événement invalide'),
})
