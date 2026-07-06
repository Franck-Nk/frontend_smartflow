import React, { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { LogOut, Menu, Bell, Sparkles } from 'lucide-react'
import Avatar from '../common/Avatar'

export default function Navbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="glass-navbar fixed top-0 left-0 right-0 z-40 h-16 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2.5 rounded-sf text-ink-500 hover:text-ink hover:bg-ink-100/80 transition-all duration-200"
          aria-label="Menu"
        >
          <Menu className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 bg-gradient-to-br from-primary-600 to-primary-800 rounded-sf-lg flex items-center justify-center shadow-glow transition-transform duration-250 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-white" strokeWidth={2} />
          </div>
          <span className="text-xl font-heading font-bold text-ink tracking-tight">
            Smart<span className="text-primary-600">Flow</span>
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="p-2.5 rounded-sf text-ink-500 hover:text-ink hover:bg-ink-100/80 transition-all duration-200 relative"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" strokeWidth={1.75} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="hidden sm:block w-px h-6 bg-ink-200 mx-2" />

        <div className="flex items-center gap-3 pl-1">
          <Avatar
            name={`${user?.firstName} ${user?.lastName}`}
            size="sm"
            className="hidden sm:flex"
          />
          <div className="hidden md:block text-right">
            <p className="text-label text-ink font-medium">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-caption text-ink-400 capitalize">{user?.role.toLowerCase()}</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-2.5 rounded-sf text-ink-500 hover:text-danger-600 hover:bg-danger-50 transition-all duration-200"
            title="Déconnexion"
            aria-label="Déconnexion"
          >
            <LogOut className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </nav>
  )
}
