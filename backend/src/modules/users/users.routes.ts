import { Router } from 'express'
import * as usersService from './users.service.js'
import { updateUserSchema, userIdParamSchema } from './users.validator.js'
import { validateBody, validateParams } from '../../middlewares/validate.middleware.js'
import { authenticate, requireRoles, type AuthRequest } from '../../middlewares/auth.middleware.js'
import { Role } from '@prisma/client'

const router = Router()

router.use(authenticate, requireRoles(Role.ADMIN))

router.get('/users', async (_req, res, next) => {
  try {
    const users = await usersService.getAllUsers()
    res.json(users)
  } catch (error) {
    next(error)
  }
})

router.put('/users/:id', validateParams(userIdParamSchema), validateBody(updateUserSchema), async (req, res, next) => {
  try {
    const user = await usersService.updateUser(req.params.id as string, req.body)
    res.json(user)
  } catch (error) {
    next(error)
  }
})

router.delete('/users/:id', validateParams(userIdParamSchema), async (req: AuthRequest, res, next) => {
  try {
    await usersService.deleteUser(req.params.id as string, req.user!.id)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
})

export default router
