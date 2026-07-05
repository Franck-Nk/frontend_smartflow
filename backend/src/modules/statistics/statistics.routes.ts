import { Router } from 'express'
import { Role } from '@prisma/client'
import * as statisticsService from './statistics.service.js'
import { authenticate, requireRoles } from '../../middlewares/auth.middleware.js'

const router = Router()

router.get('/stats', authenticate, requireRoles(Role.ADMIN), async (_req, res, next) => {
  try {
    const stats = await statisticsService.getAdminStats()
    res.json(stats)
  } catch (error) {
    next(error)
  }
})

export default router
