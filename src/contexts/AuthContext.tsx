import React, { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/auth.service'
import { User } from './types'
import toast from 'react-hot-toast'

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<User>
  register: (data: { email: string; password: string; firstName: string; lastName: string; role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT'; phoneNumber?: string }) => Promise<void>
  logout: () => void
  updateUser: (data: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('token')
      if (storedToken) {
        try {
          const userData = await authService.me()
          setUser(userData)
        } catch {
          localStorage.removeItem('token')
        }
      }
      setIsLoading(false)
    }
    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password)
    localStorage.setItem('token', response.token)
    setToken(response.token)
    setUser(response.user)
    return response.user
  }

  const register = async (data: {
    email: string
    password: string
    firstName: string
    lastName: string
    role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT'
    phoneNumber?: string
  }) => {
    const response = await authService.register(data)
    localStorage.setItem('token', response.token)
    setToken(response.token)
    setUser(response.user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const updateUser = async (data: Partial<User>) => {
    const updated = await authService.updateProfile(data)
    setUser(updated)
    toast.success('Profil mis à jour')
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}