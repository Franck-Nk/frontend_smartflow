import bcrypt from 'bcryptjs'
import { Role } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'
import { signToken } from '../../lib/jwt.js'
import { toUserDto } from '../../utils/mappers.js'
import { conflict, forbidden, notFound, unauthorized } from '../../utils/app-error.js'

const SALT_ROUNDS = 10

export async function register(data: {
  email: string
  password: string
  firstName: string
  lastName: string
  role: Role
  phoneNumber?: string
}) {
  if (data.role === Role.ADMIN) {
    throw forbidden('Le rôle administrateur ne peut pas être créé via l\'inscription')
  }

  const existing = await prisma.user.findUnique({ where: { email: data.email } })
  if (existing) {
    throw conflict('Cet email est déjà utilisé')
  }

  const passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS)
  const user = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role,
      phoneNumber: data.phoneNumber,
    },
  })

  const token = signToken({ sub: user.id, role: user.role })
  return { user: toUserDto(user), token }
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    throw unauthorized('Identifiants invalides')
  }

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) {
    throw unauthorized('Identifiants invalides')
  }

  const token = signToken({ sub: user.id, role: user.role })
  return { user: toUserDto(user), token }
}

export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) {
    throw notFound('Utilisateur introuvable')
  }
  return toUserDto(user)
}

export async function updateProfile(
  userId: string,
  data: Partial<{
    firstName: string
    lastName: string
    phoneNumber: string
    password: string
  }>
) {
  const updateData: {
    firstName?: string
    lastName?: string
    phoneNumber?: string
    passwordHash?: string
  } = {}

  if (data.firstName) updateData.firstName = data.firstName
  if (data.lastName) updateData.lastName = data.lastName
  if (data.phoneNumber !== undefined) updateData.phoneNumber = data.phoneNumber
  if (data.password) {
    updateData.passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS)
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: updateData,
  })

  return toUserDto(user)
}
