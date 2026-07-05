import React from 'react'
import AdminStats from '../../components/admin/AdminStats'
import { adminService } from '../../services/admin.service'
import { useQuery } from '../../utils/helpers'

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery(() => adminService.getStats(), [])

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord administrateur</h1>
        <p className="text-gray-600 mt-1">Vue d'ensemble de la plateforme SmartFlow</p>
      </div>
      <AdminStats stats={stats} />
    </div>
  )
}
