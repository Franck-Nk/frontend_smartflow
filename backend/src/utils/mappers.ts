import type { Event, Registration, User, EventStatus, RegistrationStatus } from '@prisma/client'

type EventWithOrganizer = Event & {
  organizer: Pick<User, 'firstName' | 'lastName'>
  _count?: { registrations: number }
}

type RegistrationWithRelations = Registration & {
  participant: Pick<User, 'firstName' | 'lastName' | 'email'>
  event?: EventWithOrganizer
}

export interface UserDto {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT'
  phoneNumber?: string
  createdAt: string
}

export interface EventDto {
  id: string
  title: string
  description: string
  location: string
  startDate: string
  endDate: string
  capacity: number
  organizerId: string
  organizerName: string
  category: string
  status: 'DRAFT' | 'PUBLISHED' | 'CANCELLED'
  imageUrl?: string
  registeredCount: number
  createdAt: string
}

export interface RegistrationDto {
  id: string
  eventId: string
  participantId: string
  participantName: string
  participantEmail: string
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'ATTENDED'
  qrCode: string
  registeredAt: string
  event?: EventDto
}

export function toUserDto(user: User): UserDto {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    phoneNumber: user.phoneNumber ?? undefined,
    createdAt: user.createdAt.toISOString(),
  }
}

export function toEventDto(event: EventWithOrganizer, registeredCount?: number): EventDto {
  const count =
    registeredCount ??
    event._count?.registrations ??
    0

  return {
    id: event.id,
    title: event.title,
    description: event.description,
    location: event.location,
    startDate: event.startDate.toISOString(),
    endDate: event.endDate.toISOString(),
    capacity: event.capacity,
    organizerId: event.organizerId,
    organizerName: `${event.organizer.firstName} ${event.organizer.lastName}`,
    category: event.category,
    status: event.status as EventDto['status'],
    imageUrl: event.imageUrl ?? undefined,
    registeredCount: count,
    createdAt: event.createdAt.toISOString(),
  }
}

export function toRegistrationDto(registration: RegistrationWithRelations): RegistrationDto {
  return {
    id: registration.id,
    eventId: registration.eventId,
    participantId: registration.participantId,
    participantName: `${registration.participant.firstName} ${registration.participant.lastName}`,
    participantEmail: registration.participant.email,
    status: registration.status as RegistrationDto['status'],
    qrCode: registration.qrCode,
    registeredAt: registration.registeredAt.toISOString(),
    event: registration.event ? toEventDto(registration.event) : undefined,
  }
}

export function countConfirmedRegistrations(
  statuses: RegistrationStatus[] = ['CONFIRMED', 'ATTENDED']
): { status: { in: RegistrationStatus[] } } {
  return { status: { in: statuses } }
}
