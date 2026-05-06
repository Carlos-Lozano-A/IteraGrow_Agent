import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import clientRoutes from './routes/clientRoutes.js'
import diagnosticRoutes from './routes/diagnosticRoutes.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3001
const frontendUrl = process.env.FRONTEND_URL || 'http://127.0.0.1:5173'

app.use(cors({ origin: frontendUrl }))
app.use(express.json({ limit: '1mb' }))

app.get('/health', (_request, response) => {
  response.json({
    ok: true,
    service: 'iteragrow-agent-backend',
    databaseConfigured: Boolean(process.env.DATABASE_URL),
  })
})

app.use('/api/diagnostic', diagnosticRoutes)
app.use('/api/clients', clientRoutes)

app.use((error, _request, response, _next) => {
  console.error(error)
  response.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'production' ? undefined : error.message,
  })
})

app.listen(port, () => {
  console.log(`IteraGrow backend running on http://127.0.0.1:${port}`)
})
