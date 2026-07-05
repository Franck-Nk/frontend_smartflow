import type { Request, Response, NextFunction } from 'express'
import { Role } from '@prisma/client'
import { verifyToken } from '../lib/jwt.js'
import { forbidden, unauthorized } from '../utils/app-error.js'

export interface AuthRequest extends Request {
  user?: { id: string; role: Role }
}

export function authenticate(req: AuthRequest, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    next(unauthorized('Token manquant'))
    return
  }

  try {
    const payload = verifyToken(header.slice(7))
    req.user = { id: payload.sub, role: payload.role }
    next()
  } catch {
    next(unauthorized('Token invalide ou expiré'))
  }
}

export function optionalAuthenticate(req: AuthRequest, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    next()
    return
  }

  try {
    const payload = verifyToken(header.slice(7))
    req.user = { id: payload.sub, role: payload.role }
  } catch {
    // Ignore invalid token for optional auth
  }
  next()
}

export function requireRoles(...roles: Role[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(unauthorized())
      return
    }
    if (!roles.includes(req.user.role)) {
      next(forbidden('Rôle insuffisant'))
      return
    }
    next()
  }
}
