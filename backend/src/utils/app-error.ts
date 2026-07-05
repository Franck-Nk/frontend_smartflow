export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function badRequest(message: string): AppError {
  return new AppError(400, message)
}

export function unauthorized(message = 'Non autorisé'): AppError {
  return new AppError(401, message)
}

export function forbidden(message = 'Accès refusé'): AppError {
  return new AppError(403, message)
}

export function notFound(message = 'Ressource introuvable'): AppError {
  return new AppError(404, message)
}

export function conflict(message: string): AppError {
  return new AppError(409, message)
}
