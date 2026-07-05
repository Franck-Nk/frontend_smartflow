import { api } from './api'
import { User } from '../contexts/types'

export const authService = {
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  register: async (userData: {
    email: string
    password: string
    firstName: string
    lastName: string
    role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT'
    phoneNumber?: string
  }): Promise<{ user: User; token: string }> => {
    const { data } = await api.post('/auth/register', userData)
    return data
  },

  me: async (): Promise<User> => {
    const { data } = await api.get('/auth/me')
    return data
  },

  updateProfile: async (userData: Partial<User> & { password?: string }): Promise<User> => {
    const { data } = await api.put('/auth/me', userData)
    return data
  },
}