export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT'
  phoneNumber?: string
  createdAt: string
}

export interface Event {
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

export interface Registration {
  id: string
  eventId: string
  participantId: string
  participantName: string
  participantEmail: string
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'ATTENDED'
  qrCode: string
  registeredAt: string
  event?: Event
}

export interface Stats {
  totalUsers: number
  totalEvents: number
  totalRegistrations: number
  totalRevenue: number
  eventsByStatus: { draft: number; published: number; cancelled: number }
  registrationsByMonth: { month: string; count: number }[]
  topEvents: { title: string; registrations: number }[]
}