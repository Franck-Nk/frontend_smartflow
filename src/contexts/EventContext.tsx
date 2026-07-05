import React, { createContext, useContext, useState, useCallback } from 'react'
import { eventService } from '../services/event.service'
import { Event } from './types'
import toast from 'react-hot-toast'

interface EventContextType {
  events: Event[]
  currentEvent: Event | null
  isLoading: boolean
  fetchEvents: (params?: { status?: string; category?: string; search?: string }) => Promise<void>
  fetchEvent: (id: string) => Promise<void>
  createEvent: (data: Omit<Event, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'createdAt'>) => Promise<Event>
  updateEvent: (id: string, data: Partial<Event>) => Promise<Event>
  deleteEvent: (id: string) => Promise<void>
  fetchMyEvents: () => Promise<void>
}

const EventContext = createContext<EventContextType | undefined>(undefined)

export function EventProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<Event[]>([])
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const fetchEvents = useCallback(async (params?: { status?: string; category?: string; search?: string }) => {
    setIsLoading(true)
    try {
      const data = await eventService.getAll(params)
      setEvents(data)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors du chargement des événements')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const fetchEvent = useCallback(async (id: string) => {
    setIsLoading(true)
    try {
      const data = await eventService.getById(id)
      setCurrentEvent(data)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors du chargement de l\'événement')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const createEvent = useCallback(async (data: Omit<Event, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'createdAt'>): Promise<Event> => {
    setIsLoading(true)
    try {
      const event = await eventService.create(data)
      setEvents((prev) => [...prev, event])
      toast.success('Événement créé avec succès')
      return event
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la création de l\'événement')
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const updateEvent = useCallback(async (id: string, data: Partial<Event>): Promise<Event> => {
    setIsLoading(true)
    try {
      const updated = await eventService.update(id, data)
      setEvents((prev) => prev.map((e) => (e.id === id ? updated : e)))
      if (currentEvent?.id === id) setCurrentEvent(updated)
      toast.success('Événement mis à jour')
      return updated
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la mise à jour')
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [currentEvent?.id])

  const deleteEvent = useCallback(async (id: string) => {
    setIsLoading(true)
    try {
      await eventService.delete(id)
      setEvents((prev) => prev.filter((e) => e.id !== id))
      toast.success('Événement supprimé')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la suppression')
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const fetchMyEvents = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await eventService.getMyEvents()
      setEvents(data)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors du chargement')
    } finally {
      setIsLoading(false)
    }
  }, [])

  return (
    <EventContext.Provider
      value={{
        events,
        currentEvent,
        isLoading,
        fetchEvents,
        fetchEvent,
        createEvent,
        updateEvent,
        deleteEvent,
        fetchMyEvents,
      }}
    >
      {children}
    </EventContext.Provider>
  )
}

export function useEvents() {
  const context = useContext(EventContext)
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider')
  }
  return context
}