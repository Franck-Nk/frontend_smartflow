import { Router } from 'express'
import * as authService from './auth.service.js'
import { registerSchema, loginSchema, updateProfileSchema } from './auth.validator.js'
import { validateBody } from '../../middlewares/validate.middleware.js'
import { authenticate, type AuthRequest } from '../../middlewares/auth.middleware.js'

const router = Router()

router.post('/register', validateBody(registerSchema), async (req, res, next) => {
  try {
    const result = await authService.register(req.body)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
})

router.post('/login', validateBody(loginSchema), async (req, res, next) => {
  try {
    const result = await authService.login(req.body.email, req.body.password)
    res.json(result)
  } catch (error) {
    next(error)
  }
})

router.get('/me', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const user = await authService.getMe(req.user!.id)
    res.json(user)
  } catch (error) {
    next(error)
  }
})

router.put('/me', authenticate, validateBody(updateProfileSchema), async (req: AuthRequest, res, next) => {
  try {
    const user = await authService.updateProfile(req.user!.id, req.body)
    res.json(user)
  } catch (error) {
    next(error)
  }
})

export default router
