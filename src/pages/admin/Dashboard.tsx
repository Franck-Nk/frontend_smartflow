import React from 'react'
import AdminStats from '../../components/admin/AdminStats'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import { adminService } from '../../services/admin.service'
import { useQuery } from '../../utils/helpers'

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery(() => adminService.getStats(), [])

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Tableau de bord administrateur"
        subtitle="Vue d'ensemble de la plateforme SmartFlow"
      />
      <AdminStats stats={stats} />
    </div>
  )
}
