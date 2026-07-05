import { Router } from 'express'
import { Role } from '@prisma/client'
import * as registrationsService from './registrations.service.js'
import {
  createRegistrationSchema,
  registrationIdParamSchema,
  eventIdParamSchema,
} from './registrations.validator.js'
import { validateBody, validateParams } from '../../middlewares/validate.middleware.js'
import { authenticate, requireRoles, type AuthRequest } from '../../middlewares/auth.middleware.js'

const router = Router()

router.post(
  '/',
  authenticate,
  requireRoles(Role.PARTICIPANT),
  validateBody(createRegistrationSchema),
  async (req: AuthRequest, res, next) => {
    try {
      const registration = await registrationsService.register(req.user!.id, req.body.eventId)
      res.status(201).json(registration)
    } catch (error) {
      next(error)
    }
  }
)

router.get('/my', authenticate, requireRoles(Role.PARTICIPANT), async (req: AuthRequest, res, next) => {
  try {
    const registrations = await registrationsService.getMyRegistrations(req.user!.id)
    res.json(registrations)
  } catch (error) {
    next(error)
  }
})

router.get(
  '/event/:eventId',
  authenticate,
  requireRoles(Role.ORGANIZER, Role.ADMIN),
  validateParams(eventIdParamSchema),
  async (req: AuthRequest, res, next) => {
    try {
      const registrations = await registrationsService.getEventRegistrations(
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

router.delete(
  '/:id',
  authenticate,
  requireRoles(Role.PARTICIPANT),
  validateParams(registrationIdParamSchema),
  async (req: AuthRequest, res, next) => {
    try {
      await registrationsService.cancelRegistration(req.params.id as string, req.user!.id)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  }
)

export default router
