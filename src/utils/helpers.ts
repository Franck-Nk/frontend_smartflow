import React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]): string => {
  return twMerge(clsx(inputs))
}

export const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateString))
}

export const getRoleLabel = (role: string): string => {
  const labels: Record<string, string> = {
    ADMIN: 'Administrateur',
    ORGANIZER: 'Organisateur',
    PARTICIPANT: 'Participant',
  }
  return labels[role] || role
}

export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    DRAFT: 'Brouillon',
    PUBLISHED: 'Publié',
    CANCELLED: 'Annulé',
    PENDING: 'En attente',
    CONFIRMED: 'Confirmé',
    ATTENDED: 'Présent',
  }
  return labels[status] || status
}

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    DRAFT: 'bg-ink-100 text-ink-600',
    PUBLISHED: 'bg-success-50 text-success-700',
    CANCELLED: 'bg-danger-50 text-danger-700',
    PENDING: 'bg-warning-50 text-warning-600',
    CONFIRMED: 'bg-accent-50 text-accent-700',
    ATTENDED: 'bg-primary-50 text-primary-700',
  }
  return colors[status] || 'bg-ink-100 text-ink-600'
}

export const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    CONFERENCE: 'Conférence',
    WORKSHOP: 'Atelier',
    CONCERT: 'Concert',
    EXHIBITION: 'Exposition',
    SPORT: 'Sport',
    OTHER: 'Autre',
  }
  return labels[category] || category
}

export function useQuery<T>(fn: () => Promise<T>, deps: any[], opts?: { enabled?: boolean }): { data: T | undefined; isLoading: boolean } {
  const [data, setData] = React.useState<T | undefined>(undefined)
  const [loading, setLoading] = React.useState(Boolean(opts?.enabled ?? true))

  React.useEffect(() => {
    let cancel = false
    setLoading(true)
    fn().then((r) => {
      if (!cancel) { setData(r); setLoading(false) }
    }).catch(() => {
      if (!cancel) setLoading(false)
    })
    return () => { cancel = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, isLoading: !data && loading }
}
