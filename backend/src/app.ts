import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
import { env } from './config/env.js'
import { errorHandler } from './middlewares/validate.middleware.js'
import authRoutes from './modules/auth/auth.routes.js'
import adminRoutes from './modules/users/users.routes.js'
import eventsRoutes from './modules/events/events.routes.js'
import registrationsRoutes from './modules/registrations/registrations.routes.js'
import attendanceRoutes from './modules/attendance/attendance.routes.js'
import statisticsRoutes from './modules/statistics/statistics.routes.js'
import { ensureDefaultAdmin } from './lib/ensure-default-admin.js'

const app = express()

app.use(helmet())
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }))
app.use(morgan('dev'))
app.use(express.json())

const __dirname = path.dirname(fileURLToPath(import.meta.url))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/admin', statisticsRoutes)
app.use('/api/events', eventsRoutes)
app.use('/api/registrations', registrationsRoutes)
app.use('/api/attendance', attendanceRoutes)

app.use(errorHandler)

ensureDefaultAdmin()
  .then(() => {
    app.listen(env.PORT, () => {
      console.log(`SmartFlow API running on http://localhost:${env.PORT}`)
    })
  })
  .catch((err) => {
    console.error('Impossible de créer le compte admin par défaut:', err)
    process.exit(1)
  })

export default app
