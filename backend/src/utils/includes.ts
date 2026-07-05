import { RegistrationStatus } from '@prisma/client'

export const confirmedRegistrationStatuses: RegistrationStatus[] = [
  RegistrationStatus.CONFIRMED,
  RegistrationStatus.ATTENDED,
]

export const registrationInclude = {
  participant: { select: { firstName: true, lastName: true, email: true } },
  event: {
    include: {
      organizer: { select: { firstName: true, lastName: true } },
      _count: {
        select: {
          registrations: {
            where: { status: { in: confirmedRegistrationStatuses } },
          },
        },
      },
    },
  },
}

export const eventInclude = {
  organizer: { select: { firstName: true, lastName: true } },
  _count: {
    select: {
      registrations: {
        where: { status: { in: confirmedRegistrationStatuses } },
      },
    },
  },
}
