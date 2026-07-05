import React from 'react'

export const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateString))
}

export const cn = (...classes: (string | boolean | undefined | null)[]): string => {
  return classes.filter(Boolean).join(' ')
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
    DRAFT: 'bg-gray-100 text-gray-800',
    PUBLISHED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-blue-100 text-blue-800',
    ATTENDED: 'bg-purple-100 text-purple-800',
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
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
