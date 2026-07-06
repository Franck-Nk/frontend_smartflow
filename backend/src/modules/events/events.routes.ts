import { Router } from 'express'
import { Role } from '@prisma/client'
import * as eventsService from './events.service.js'
import {
  eventsQuerySchema,
  eventIdParamSchema,
  createEventSchema,
  updateEventSchema,
} from './events.validator.js'
import { validateBody, validateParams, validateQuery } from '../../middlewares/validate.middleware.js'
import {
  authenticate,
  optionalAuthenticate,
  requireRoles,
  type AuthRequest,
} from '../../middlewares/auth.middleware.js'
import { eventImageUpload } from '../../middlewares/upload.middleware.js'
import { badRequest } from '../../utils/app-error.js'

const router = Router()

router.post(
  '/upload-image',
  authenticate,
  requireRoles(Role.ORGANIZER),
  (req: AuthRequest, res, next) => {
    eventImageUpload.single('image')(req, res, (err) => {
      if (err) {
        next(err)
        return
      }
      if (!req.file) {
        next(badRequest('Aucun fichier image fourni'))
        return
      }
      res.status(201).json({ imageUrl: `/uploads/events/${req.file.filename}` })
    })
  }
)

router.get('/', optionalAuthenticate, validateQuery(eventsQuerySchema), async (req: AuthRequest, res, next) => {
  try {
    const events = await eventsService.getEvents(req.query as never, req.user)
    res.json(events)
  } catch (error) {
    next(error)
  }
})

router.get('/my', authenticate, requireRoles(Role.ORGANIZER), async (req: AuthRequest, res, next) => {
  try {
    const events = await eventsService.getMyEvents(req.user!.id)
    res.json(events)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', optionalAuthenticate, validateParams(eventIdParamSchema), async (req: AuthRequest, res, next) => {
  try {
    const event = await eventsService.getEventById(req.params.id as string, req.user)
    res.json(event)
  } catch (error) {
    next(error)
  }
})

router.post(
  '/',
  authenticate,
  requireRoles(Role.ORGANIZER),
  validateBody(createEventSchema),
  async (req: AuthRequest, res, next) => {
    try {
      const body = { ...req.body, imageUrl: req.body.imageUrl || undefined }
      const event = await eventsService.createEvent(req.user!.id, body)
      res.status(201).json(event)
    } catch (error) {
      next(error)
    }
  }
)

router.put(
  '/:id',
  authenticate,
  requireRoles(Role.ORGANIZER, Role.ADMIN),
  validateParams(eventIdParamSchema),
  validateBody(updateEventSchema),
  async (req: AuthRequest, res, next) => {
    try {
      const body = { ...req.body, imageUrl: req.body.imageUrl || undefined }
      const event = await eventsService.updateEvent(
        req.params.id as string,
        req.user!.id,
        req.user!.role,
        body
      )
      res.json(event)
    } catch (error) {
      next(error)
    }
  }
)

router.delete(
  '/:id',
  authenticate,
  requireRoles(Role.ORGANIZER, Role.ADMIN),
  validateParams(eventIdParamSchema),
  async (req: AuthRequest, res, next) => {
    try {
      await eventsService.deleteEvent(req.params.id as string, req.user!.id, req.user!.role)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  }
)

export default router
