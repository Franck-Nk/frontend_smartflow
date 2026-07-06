import bcrypt from 'bcryptjs'
import { Role } from '@prisma/client'
import { prisma } from './prisma.js'

const DEFAULT_ADMIN = {
  email: 'admin@smartflow.com',
  password: 'password123',
  firstName: 'Admin',
  lastName: 'SmartFlow',
}

export async function ensureDefaultAdmin() {
  const existing = await prisma.user.findUnique({
    where: { email: DEFAULT_ADMIN.email },
  })

  if (existing) return

  await prisma.user.create({
    data: {
      email: DEFAULT_ADMIN.email,
      passwordHash: await bcrypt.hash(DEFAULT_ADMIN.password, 10),
      firstName: DEFAULT_ADMIN.firstName,
      lastName: DEFAULT_ADMIN.lastName,
      role: Role.ADMIN,
    },
  })

  console.log(`Compte administrateur par défaut créé : ${DEFAULT_ADMIN.email}`)
}
