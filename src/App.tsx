import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/layout/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/admin/Dashboard'
import AdminUsers from './pages/admin/Users'
import AdminEvents from './pages/admin/Events'
import OrganizerDashboard from './pages/organizer/Dashboard'
import CreateEvent from './pages/organizer/CreateEvent'
import MyEvents from './pages/organizer/MyEvents'
import ScanQR from './pages/organizer/ScanQR'
import Attendance from './pages/organizer/Attendance'
import ParticipantCatalog from './pages/participant/Catalog'
import EventDetails from './pages/participant/EventDetails'
import RegisterEvent from './pages/participant/Register'
import MyRegistrations from './pages/participant/MyRegistrations'
import Ticket from './pages/participant/Ticket'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin/dashboard' : user.role === 'ORGANIZER' ? '/organizer/dashboard' : '/catalog'} replace />
  }

  return <>{children}</>
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Layout />}>
        <Route path="admin/dashboard" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="admin/users" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminUsers />
          </ProtectedRoute>
        } />
        <Route path="admin/events" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminEvents />
          </ProtectedRoute>
        } />
        <Route path="organizer/dashboard" element={
          <ProtectedRoute allowedRoles={['ORGANIZER']}>
            <OrganizerDashboard />
          </ProtectedRoute>
        } />
        <Route path="organizer/create-event" element={
          <ProtectedRoute allowedRoles={['ORGANIZER']}>
            <CreateEvent />
          </ProtectedRoute>
        } />
        <Route path="organizer/my-events" element={
          <ProtectedRoute allowedRoles={['ORGANIZER']}>
            <MyEvents />
          </ProtectedRoute>
        } />
        <Route path="organizer/scan-qr" element={
          <ProtectedRoute allowedRoles={['ORGANIZER']}>
            <ScanQR />
          </ProtectedRoute>
        } />
        <Route path="organizer/attendance" element={
          <ProtectedRoute allowedRoles={['ORGANIZER']}>
            <Attendance />
          </ProtectedRoute>
        } />
        <Route path="catalog" element={<ParticipantCatalog />} />
        <Route path="events/:id" element={<EventDetails />} />
        <Route path="events/register/:id" element={
          <ProtectedRoute allowedRoles={['PARTICIPANT']}>
            <RegisterEvent />
          </ProtectedRoute>
        } />
        <Route path="my-registrations" element={
          <ProtectedRoute allowedRoles={['PARTICIPANT']}>
            <MyRegistrations />
          </ProtectedRoute>
        } />
        <Route path="ticket/:registrationId" element={
          <ProtectedRoute allowedRoles={['PARTICIPANT']}>
            <Ticket />
          </ProtectedRoute>
        } />
        <Route path="settings" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'ORGANIZER', 'PARTICIPANT']}>
            <Settings />
          </ProtectedRoute>
        } />
        <Route index element={<Navigate to="/catalog" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
