import React, { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { cn } from '../../utils/helpers'
import gsap from 'gsap'
import {
  LayoutDashboard,
  Users,
  Calendar,
  CalendarPlus,
  QrCode,
  UserCheck,
  Search,
  ClipboardList,
  Settings,
} from 'lucide-react'

const adminLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  { to: '/admin/users', icon: Users, label: 'Utilisateurs' },
  { to: '/admin/events', icon: Calendar, label: 'Événements' },
]

const organizerLinks = [
  { to: '/organizer/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  { to: '/organizer/create-event', icon: CalendarPlus, label: 'Créer un événement' },
  { to: '/organizer/my-events', icon: Calendar, label: 'Mes événements' },
  { to: '/organizer/scan-qr', icon: QrCode, label: 'Scanner QR Code' },
  { to: '/organizer/attendance', icon: UserCheck, label: 'Présences' },
]

const participantLinks = [
  { to: '/catalog', icon: Search, label: 'Catalogue' },
  { to: '/my-registrations', icon: ClipboardList, label: 'Mes inscriptions' },
]

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user } = useAuth()
  const location = useLocation()
  const sidebarRef = useRef<HTMLElement>(null)

  const links = user?.role === 'ADMIN'
    ? adminLinks
    : user?.role === 'ORGANIZER'
    ? organizerLinks
    : participantLinks

  useEffect(() => {
    if (sidebarRef.current && window.innerWidth < 1024) {
      gsap.to(sidebarRef.current, {
        x: isOpen ? 0 : -280,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [isOpen])

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      onClose()
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm z-20 lg:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}
      <aside
        ref={sidebarRef}
        className={cn(
          'fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 glass-sidebar',
          'lg:translate-x-0',
          !isOpen && '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          <nav className="flex-1 px-4 py-6 space-y-1">
            <p className="px-3 mb-3 text-caption font-medium text-ink-400 uppercase tracking-wider">
              Navigation
            </p>
            {links.map((link) => {
              const isActive = location.pathname === link.to
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={handleNavClick}
                  className={cn(
                    'group flex items-center gap-3 px-3 py-2.5 rounded-sf text-label font-medium transition-all duration-200',
                    isActive
                      ? 'bg-primary-50 text-primary-700 shadow-soft'
                      : 'text-ink-600 hover:bg-ink-50 hover:text-ink'
                  )}
                >
                  <link.icon
                    className={cn(
                      'h-5 w-5 flex-shrink-0 transition-colors duration-200',
                      isActive ? 'text-primary-600' : 'text-ink-400 group-hover:text-ink-600'
                    )}
                    strokeWidth={1.75}
                  />
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600" />
                  )}
                </NavLink>
              )
            })}
          </nav>

          <div className="p-4 border-t border-ink-100/80">
            <NavLink
              to="/settings"
              onClick={handleNavClick}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-sf text-label font-medium transition-all duration-200',
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-ink-600 hover:bg-ink-50'
                )
              }
            >
              <Settings className="h-5 w-5 text-ink-400" strokeWidth={1.75} />
              <span>Paramètres</span>
            </NavLink>
          </div>
        </div>
      </aside>
    </>
  )
}
