import { Router } from 'express'
import { Role } from '@prisma/client'
import * as attendanceService from './attendance.service.js'
import { validateQrSchema, eventIdParamSchema } from './attendance.validator.js'
import { validateBody, validateParams } from '../../middlewares/validate.middleware.js'
import { authenticate, requireRoles, type AuthRequest } from '../../middlewares/auth.middleware.js'

const router = Router()

router.post(
  '/validate',
  authenticate,
  requireRoles(Role.ORGANIZER),
  validateBody(validateQrSchema),
  async (req: AuthRequest, res, next) => {
    try {
      const registration = await attendanceService.validateQrCode(
        req.body.qrCode,
        req.user!.id,
        req.user!.role
      )
      res.json(registration)
    } catch (error) {
      next(error)
    }
  }
)

router.get(
  '/event/:eventId',
  authenticate,
  requireRoles(Role.ORGANIZER, Role.ADMIN),
  validateParams(eventIdParamSchema),
  async (req: AuthRequest, res, next) => {
    try {
      const registrations = await attendanceService.getEventAttendance(
        req.params.eventId as string,
        req.user!.id,
        req.user!.role
      )
      res.json(registrations)
    } catch (error) {
      next(error)
    }
  }
)

export default router
