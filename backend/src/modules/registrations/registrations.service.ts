import { EventStatus, RegistrationStatus, Role } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'
import { toRegistrationDto } from '../../utils/mappers.js'
import { registrationInclude } from '../../utils/includes.js'
import { conflict, forbidden, notFound } from '../../utils/app-error.js'
import { generateQrCode } from '../../utils/qrcode.util.js'

export async function register(participantId: string, eventId: string) {
  return prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({ where: { id: eventId } })
    if (!event) {
      throw notFound('Événement introuvable')
    }

    if (event.status !== EventStatus.PUBLISHED) {
      throw conflict('Cet événement n\'accepte pas d\'inscriptions')
    }

    const existing = await tx.registration.findUnique({
      where: { eventId_participantId: { eventId, participantId } },
    })

    if (existing && existing.status !== RegistrationStatus.CANCELLED) {
      throw conflict('Vous êtes déjà inscrit à cet événement')
    }

    const confirmedCount = await tx.registration.count({
      where: {
        eventId,
        status: { in: [RegistrationStatus.CONFIRMED, RegistrationStatus.ATTENDED] },
      },
    })

    if (confirmedCount >= event.capacity) {
      throw conflict('La capacité maximale de l\'événement est atteinte')
    }

    if (existing) {
      const updated = await tx.registration.update({
        where: { id: existing.id },
        data: {
          status: RegistrationStatus.CONFIRMED,
          qrCode: generateQrCode(),
          registeredAt: new Date(),
        },
        include: registrationInclude,
      })
      return toRegistrationDto(updated)
    }

    const registration = await tx.registration.create({
      data: {
        eventId,
        participantId,
        status: RegistrationStatus.CONFIRMED,
        qrCode: generateQrCode(),
      },
      include: registrationInclude,
    })

    return toRegistrationDto(registration)
  })
}

export async function cancelRegistration(registrationId: string, participantId: string) {
  const registration = await prisma.registration.findUnique({
    where: { id: registrationId },
    include: { event: true },
  })

  if (!registration) {
    throw notFound('Inscription introuvable')
  }

  if (registration.participantId !== participantId) {
    throw forbidden('Vous ne pouvez annuler que vos propres inscriptions')
  }

  if (registration.status === RegistrationStatus.CANCELLED) {
    throw conflict('Cette inscription est déjà annulée')
  }

  if (registration.status === RegistrationStatus.ATTENDED) {
    throw conflict('Impossible d\'annuler une inscription déjà validée')
  }

  if (new Date() >= registration.event.startDate) {
    throw conflict('L\'annulation est refusée car l\'événement a déjà commencé')
  }

  await prisma.registration.update({
    where: { id: registrationId },
    data: { status: RegistrationStatus.CANCELLED },
  })
}

export async function getMyRegistrations(participantId: string) {
  const registrations = await prisma.registration.findMany({
    where: { participantId },
    include: registrationInclude,
    orderBy: { registeredAt: 'desc' },
  })

  return registrations.map(toRegistrationDto)
}

export async function getEventRegistrations(eventId: string, userId: string, userRole: Role) {
  const event = await prisma.event.findUnique({ where: { id: eventId } })
  if (!event) {
    throw notFound('Événement introuvable')
  }

  if (userRole !== Role.ADMIN && event.organizerId !== userId) {
    throw forbidden('Seul l\'organisateur propriétaire peut consulter les inscriptions')
  }

  const registrations = await prisma.registration.findMany({
    where: { eventId },
    include: registrationInclude,
    orderBy: { registeredAt: 'desc' },
  })

  return registrations.map(toRegistrationDto)
}
