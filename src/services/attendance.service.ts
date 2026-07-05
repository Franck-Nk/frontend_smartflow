import { api } from './api'
import { Registration } from '../contexts/types'

export const attendanceService = {
  validate: async (qrCode: string): Promise<Registration> => {
    const { data } = await api.post('/attendance/validate', { qrCode })
    return data
  },

  getEventAttendance: async (eventId: string): Promise<Registration[]> => {
    const { data } = await api.get(`/attendance/event/${eventId}`)
    return data
  },
}