require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const resumeRoutes = require('./routes/resume')
const interviewRoutes = require('./routes/interview')
const coldEmailRoutes = require('./routes/coldEmail')

const app = express()
const PORT = process.env.PORT || 5000

// Security
app.use(helmet())
app.use(cors({
  origin: [process.env.FRONTEND_URL || 'http://localhost:3000', 'https://*.vercel.app'],
  credentials: true,
}))
app.use(express.json({ limit: '10mb' }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 50,
  message: { error: 'Too many requests, please try again later.' }
})
app.use('/api/', limiter)

// Routes
app.use('/api/resume', resumeRoutes)
app.use('/api/interview', interviewRoutes)
app.use('/api/coldemail', coldEmailRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'CareerLens API is running 🚀' })
})

app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`🚀 CareerLens API running on http://localhost:${PORT}`)
})
