import { Role } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'
import { toUserDto } from '../../utils/mappers.js'
import { conflict, notFound } from '../../utils/app-error.js'

export async function getAllUsers() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } })
  return users.map(toUserDto)
}

export async function updateUser(id: string, data: { role?: Role }) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) {
    throw notFound('Utilisateur introuvable')
  }

  const updated = await prisma.user.update({
    where: { id },
    data: { role: data.role },
  })

  return toUserDto(updated)
}

export async function deleteUser(id: string, currentUserId: string) {
  if (id === currentUserId) {
    throw conflict('Vous ne pouvez pas supprimer votre propre compte')
  }

  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) {
    throw notFound('Utilisateur introuvable')
  }

  await prisma.user.delete({ where: { id } })
}
