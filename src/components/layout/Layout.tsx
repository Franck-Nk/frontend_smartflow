import React, { useState } from 'react'
import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import Spinner from '../common/Spinner'
import { useGsapFadeIn } from '../../hooks/useGsap'

export default function Layout() {
  const { user, isLoading } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const mainRef = useGsapFadeIn<HTMLElement>([location.pathname])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center mesh-bg">
        <Spinner size="lg" />
      </div>
    )
  }

  const publicRoutes = ['/login', '/register']
  const currentPath = location.pathname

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
    <div className="min-h-screen mesh-bg">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main ref={mainRef} className="lg:pl-64 pt-16">
        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
