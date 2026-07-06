import { api } from './api'
import { Event } from '../contexts/types'

export const eventService = {
  getAll: async (params?: { status?: string; category?: string; search?: string }): Promise<Event[]> => {
    const { data } = await api.get('/events', { params })
    return data
  },

  getById: async (id: string): Promise<Event> => {
    const { data } = await api.get(`/events/${id}`)
    return data
  },

  create: async (eventData: Omit<Event, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'createdAt'>): Promise<Event> => {
    const { data } = await api.post('/events', eventData)
    return data
  },

  update: async (id: string, eventData: Partial<Event>): Promise<Event> => {
    const { data } = await api.put(`/events/${id}`, eventData)
    return data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/events/${id}`)
  },

  getMyEvents: async (): Promise<Event[]> => {
    const { data } = await api.get('/events/my')
    return data
  },

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('image', file)
    const { data } = await api.post<{ imageUrl: string }>('/events/upload-image', formData)
    return data.imageUrl
  },
}