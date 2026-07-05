import { api } from './api'
import { Stats, User } from '../contexts/types'

export const adminService = {
  getStats: async (): Promise<Stats> => {
    const { data } = await api.get('/admin/stats')
    return data
  },

  getAllUsers: async (): Promise<User[]> => {
    const { data } = await api.get('/admin/users')
    return data
  },

  updateUser: async (id: string, userData: Partial<User>): Promise<User> => {
    const { data } = await api.put(`/admin/users/${id}`, userData)
    return data
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(`/admin/users/${id}`)
  },
}