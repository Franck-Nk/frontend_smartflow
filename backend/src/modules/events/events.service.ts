import { EventCategory, EventStatus, RegistrationStatus, Role } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'
import { toEventDto } from '../../utils/mappers.js'
import { eventInclude, confirmedRegistrationStatuses } from '../../utils/includes.js'
import { badRequest, conflict, forbidden, notFound } from '../../utils/app-error.js'

async function getConfirmedCount(eventId: string): Promise<number> {
  return prisma.registration.count({
    where: {
      eventId,
      status: { in: confirmedRegistrationStatuses },
    },
  })
}

export async function getEvents(
  filters: { status?: string; category?: string; search?: string },
  user?: { id: string; role: Role }
) {
  const where: {
    status?: EventStatus
    category?: EventCategory
    OR?: Array<{ title?: { contains: string; mode: 'insensitive' }; location?: { contains: string; mode: 'insensitive' } }>
  } = {}

  if (filters.status) {
    where.status = filters.status as EventStatus
  } else if (!user || user.role === Role.PARTICIPANT) {
    where.status = EventStatus.PUBLISHED
  }

  if (filters.category) {
    where.category = filters.category as EventCategory
  }

  if (filters.search) {
    where.OR = [
      { title: { contains: filters.search, mode: 'insensitive' } },
      { location: { contains: filters.search, mode: 'insensitive' } },
    ]
  }

  const events = await prisma.event.findMany({
    where,
    include: eventInclude,
    orderBy: { startDate: 'asc' },
  })

  return events.map((e) => toEventDto(e))
}

export async function getEventById(id: string, user?: { id: string; role: Role }) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: eventInclude,
  })

  if (!event) {
    throw notFound('Événement introuvable')
  }

  const isOwner = user?.id === event.organizerId
  const isAdmin = user?.role === Role.ADMIN

  if (event.status !== EventStatus.PUBLISHED && !isOwner && !isAdmin) {
    throw forbidden('Accès refusé à cet événement')
  }

  return toEventDto(event)
}

export async function getMyEvents(organizerId: string) {
  const events = await prisma.event.findMany({
    where: { organizerId },
    include: eventInclude,
    orderBy: { createdAt: 'desc' },
  })

  return events.map((e) => toEventDto(e))
}

export async function createEvent(
  organizerId: string,
  data: {
    title: string
    description: string
    location: string
    startDate: string
    endDate: string
    capacity: number
    category: string
    status: EventStatus
    imageUrl?: string
  }
) {
  validateEventDates(data.startDate, data.endDate)

  if (data.status === EventStatus.PUBLISHED) {
    validatePublishable(data)
  }

  const event = await prisma.event.create({
    data: {
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
      capacity: data.capacity,
      organizerId,
      category: data.category as EventCategory,
      status: data.status,
      imageUrl: data.imageUrl,
    },
    include: eventInclude,
  })

  return toEventDto(event)
}

export async function updateEvent(
  id: string,
  userId: string,
  userRole: Role,
  data: Partial<{
    title: string
    description: string
    location: string
    startDate: string
    endDate: string
    capacity: number
    category: string
    status: EventStatus
    imageUrl: string
  }>
) {
  const event = await prisma.event.findUnique({ where: { id } })
  if (!event) {
    throw notFound('Événement introuvable')
  }

  if (userRole !== Role.ADMIN && event.organizerId !== userId) {
    throw forbidden('Seul l\'organisateur propriétaire peut modifier cet événement')
  }

  const startDate = data.startDate ? new Date(data.startDate) : event.startDate
  const endDate = data.endDate ? new Date(data.endDate) : event.endDate
  validateEventDates(startDate.toISOString(), endDate.toISOString())

  const newCapacity = data.capacity ?? event.capacity
  const confirmedCount = await getConfirmedCount(id)

  if (newCapacity < confirmedCount) {
    throw conflict(
      `La capacité ne peut pas être réduite en dessous du nombre d'inscriptions confirmées (${confirmedCount})`
    )
  }

  const nextStatus = data.status ?? event.status
  if (nextStatus === EventStatus.PUBLISHED) {
    validatePublishable({
      location: data.location ?? event.location,
      startDate: startDate.toISOString(),
      capacity: newCapacity,
    })
  }

  const updated = await prisma.event.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: data.startDate ? startDate : undefined,
      endDate: data.endDate ? endDate : undefined,
      capacity: data.capacity,
      category: data.category as EventCategory | undefined,
      status: data.status,
      imageUrl: data.imageUrl,
    },
    include: eventInclude,
  })

  return toEventDto(updated)
}

export async function deleteEvent(id: string, userId: string, userRole: Role) {
  const event = await prisma.event.findUnique({ where: { id } })
  if (!event) {
    throw notFound('Événement introuvable')
  }

  if (userRole !== Role.ADMIN && event.organizerId !== userId) {
    throw forbidden('Seul l\'organisateur propriétaire peut supprimer cet événement')
  }

  const confirmedCount = await getConfirmedCount(id)
  if (confirmedCount > 0) {
    throw conflict('Impossible de supprimer un événement avec des inscriptions confirmées')
  }

  await prisma.event.delete({ where: { id } })
}

function validateEventDates(startDate: string, endDate: string) {
  if (new Date(endDate) <= new Date(startDate)) {
    throw badRequest('La date de fin doit être après la date de début')
  }
}

function validatePublishable(data: { location: string; startDate: string; capacity: number }) {
  if (!data.location?.trim()) {
    throw badRequest('Le lieu est requis pour publier un événement')
  }
  if (!data.startDate) {
    throw badRequest('La date est requise pour publier un événement')
  }
  if (!data.capacity || data.capacity < 1) {
    throw badRequest('La capacité est requise pour publier un événement')
  }
}
