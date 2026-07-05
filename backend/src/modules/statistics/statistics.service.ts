import { EventStatus, RegistrationStatus } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'

export async function getAdminStats() {
  const [totalUsers, totalEvents, totalRegistrations, eventsByStatus, registrations, topEventsRaw] =
    await Promise.all([
      prisma.user.count(),
      prisma.event.count(),
      prisma.registration.count({
        where: { status: { in: [RegistrationStatus.CONFIRMED, RegistrationStatus.ATTENDED] } },
      }),
      prisma.event.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
      prisma.registration.findMany({
        where: { status: { in: [RegistrationStatus.CONFIRMED, RegistrationStatus.ATTENDED] } },
        select: { registeredAt: true },
      }),
      prisma.event.findMany({
        select: {
          title: true,
          _count: {
            select: {
              registrations: {
                where: { status: { in: [RegistrationStatus.CONFIRMED, RegistrationStatus.ATTENDED] } },
              },
            },
          },
        },
        orderBy: {
          registrations: { _count: 'desc' },
        },
        take: 5,
      }),
    ])

  const statusMap = eventsByStatus.reduce(
    (acc, item) => {
      if (item.status === EventStatus.DRAFT) acc.draft = item._count.status
      if (item.status === EventStatus.PUBLISHED) acc.published = item._count.status
      if (item.status === EventStatus.CANCELLED) acc.cancelled = item._count.status
      return acc
    },
    { draft: 0, published: 0, cancelled: 0 }
  )

  const monthCounts = new Map<string, number>()
  for (const reg of registrations) {
    const month = String(reg.registeredAt.getMonth() + 1).padStart(2, '0')
    monthCounts.set(month, (monthCounts.get(month) ?? 0) + 1)
  }

  const registrationsByMonth = Array.from(monthCounts.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }))

  const topEvents = topEventsRaw.map((e) => ({
    title: e.title,
    registrations: e._count.registrations,
  }))

  return {
    totalUsers,
    totalEvents,
    totalRegistrations,
    totalRevenue: 0,
    eventsByStatus: statusMap,
    registrationsByMonth,
    topEvents,
  }
}
