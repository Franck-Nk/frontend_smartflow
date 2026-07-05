import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { cn } from '../../utils/helpers'
import {
  LayoutDashboard,
  Users,
  Calendar,
  CalendarPlus,
  QrCode,
  UserCheck,
  Search,
  Ticket,
  ClipboardList,
  Settings,
  ChevronRight,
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

  const links = user?.role === 'ADMIN'
    ? adminLinks
    : user?.role === 'ORGANIZER'
    ? organizerLinks
    : participantLinks

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      onClose()
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 transition-transform duration-200 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          <nav className="flex-1 px-4 py-4 space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  )
                }
              >
                <link.icon className="h-5 w-5 flex-shrink-0" />
                <span>{link.label}</span>
                <ChevronRight className="h-4 w-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-200">
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
                )
              }
            >
              <Settings className="h-5 w-5" />
              <span>Paramètres</span>
            </NavLink>
          </div>
        </div>
      </aside>
    </>
  )
}
