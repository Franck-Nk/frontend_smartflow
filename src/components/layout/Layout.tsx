import React, { useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function Layout() {
  const { user, isLoading } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const publicRoutes = ['/login', '/register']
  const currentPath = window.location.pathname

  if (!user && !publicRoutes.includes(currentPath)) {
    return <Navigate to="/login" replace />
  }

  if (user && publicRoutes.includes(currentPath)) {
    const dashboard = user.role === 'ADMIN' ? '/admin/dashboard' : user.role === 'ORGANIZER' ? '/organizer/dashboard' : '/catalog'
    return <Navigate to={dashboard} replace />
  }

  if (publicRoutes.includes(currentPath)) {
    return <Outlet />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="lg:pl-64">
        <div className="p-6 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
