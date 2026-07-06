import type { Request, Response, NextFunction } from 'express'
import { ZodError, ZodSchema } from 'zod'
import { AppError, badRequest } from '../utils/app-error.js'

export function validateBody<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.body = schema.parse(req.body)
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        next(badRequest(error.errors[0]?.message ?? 'Données invalides'))
        return
      }
      next(error)
    }
  }
}

export function validateQuery<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.query = schema.parse(req.query) as typeof req.query
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        next(badRequest(error.errors[0]?.message ?? 'Paramètres invalides'))
        return
      }
      next(error)
    }
  }
}

export function validateParams<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.params = schema.parse(req.params) as typeof req.params
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        next(badRequest(error.errors[0]?.message ?? 'Paramètres invalides'))
        return
      }
      next(error)
    }
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message })
    return
  }

  if (err instanceof Error && err.message.includes('Format non supporté')) {
    res.status(400).json({ message: err.message })
    return
  }

  if (err && typeof err === 'object' && 'code' in err && err.code === 'LIMIT_FILE_SIZE') {
    res.status(400).json({ message: 'L\'image ne doit pas dépasser 5 Mo' })
    return
  }

  console.error(err)
  res.status(500).json({ message: 'Erreur interne du serveur' })
}
