import bcrypt from 'bcryptjs'
import { PrismaClient, Role, EventCategory, EventStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@smartflow.com' },
    update: {},
    create: {
      email: 'admin@smartflow.com',
      passwordHash,
      firstName: 'Admin',
      lastName: 'SmartFlow',
      role: Role.ADMIN,
    },
  })

  const organizer = await prisma.user.upsert({
    where: { email: 'organizer@smartflow.com' },
    update: {},
    create: {
      email: 'organizer@smartflow.com',
      passwordHash,
      firstName: 'Marie',
      lastName: 'Organisateur',
      role: Role.ORGANIZER,
    },
  })

  const participant = await prisma.user.upsert({
    where: { email: 'participant@smartflow.com' },
    update: {},
    create: {
      email: 'participant@smartflow.com',
      passwordHash,
      firstName: 'Jean',
      lastName: 'Participant',
      role: Role.PARTICIPANT,
    },
  })

  const existingEvent = await prisma.event.findFirst({
    where: { title: 'Conférence Tech 2026' },
  })

  if (!existingEvent) {
    await prisma.event.create({
      data: {
        title: 'Conférence Tech 2026',
        description: 'Une conférence sur les dernières innovations technologiques et l\'IA.',
        location: 'Paris, France',
        startDate: new Date('2026-09-15T09:00:00'),
        endDate: new Date('2026-09-15T18:00:00'),
        capacity: 100,
        organizerId: organizer.id,
        category: EventCategory.CONFERENCE,
        status: EventStatus.PUBLISHED,
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      },
    })
  }

  console.log('Seed terminé :')
  console.log(`  Admin       → admin@smartflow.com / password123`)
  console.log(`  Organisateur → organizer@smartflow.com / password123`)
  console.log(`  Participant  → participant@smartflow.com / password123`)
  console.log(`  IDs: admin=${admin.id}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
