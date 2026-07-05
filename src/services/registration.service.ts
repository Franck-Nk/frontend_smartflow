import { api } from './api'
import { Registration } from '../contexts/types'

export const registrationService = {
  register: async (eventId: string): Promise<Registration> => {
    const { data } = await api.post('/registrations', { eventId })
    return data
  },

  cancel: async (registrationId: string): Promise<void> => {
    await api.delete(`/registrations/${registrationId}`)
  },

  getMyRegistrations: async (): Promise<Registration[]> => {
    const { data } = await api.get('/registrations/my')
    return data
  },

  getEventRegistrations: async (eventId: string): Promise<Registration[]> => {
    const { data } = await api.get(`/registrations/event/${eventId}`)
    return data
  },
}