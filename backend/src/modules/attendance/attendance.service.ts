import { RegistrationStatus, Role } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'
import { toRegistrationDto } from '../../utils/mappers.js'
import { registrationInclude } from '../../utils/includes.js'
import { conflict, forbidden, notFound } from '../../utils/app-error.js'

export async function validateQrCode(qrCode: string, organizerId: string, userRole: Role) {
  return prisma.$transaction(async (tx) => {
    const registration = await tx.registration.findUnique({
      where: { qrCode },
      include: {
        ...registrationInclude,
        attendance: true,
      },
    })

    if (!registration) {
      throw notFound('QR Code inconnu')
    }

    if (userRole !== Role.ADMIN && registration.event.organizerId !== organizerId) {
      throw forbidden('Vous n\'êtes pas autorisé à valider les présences pour cet événement')
    }

    if (registration.status === RegistrationStatus.CANCELLED) {
      throw conflict('Cette inscription a été annulée')
    }

    if (registration.attendance || registration.status === RegistrationStatus.ATTENDED) {
      throw conflict('Présence déjà validée pour ce QR Code')
    }

    await tx.attendance.create({
      data: { registrationId: registration.id },
    })

    const updated = await tx.registration.update({
      where: { id: registration.id },
      data: { status: RegistrationStatus.ATTENDED },
      include: registrationInclude,
    })

    return toRegistrationDto(updated)
  })
}

export async function getEventAttendance(eventId: string, userId: string, userRole: Role) {
  const event = await prisma.event.findUnique({ where: { id: eventId } })
  if (!event) {
    throw notFound('Événement introuvable')
  }

  if (userRole !== Role.ADMIN && event.organizerId !== userId) {
    throw forbidden('Accès refusé')
  }

  const registrations = await prisma.registration.findMany({
    where: {
      eventId,
      status: RegistrationStatus.ATTENDED,
    },
    include: registrationInclude,
    orderBy: { registeredAt: 'desc' },
  })

  return registrations.map(toRegistrationDto)
}
