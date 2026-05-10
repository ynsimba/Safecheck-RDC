import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { z } from 'zod'

const app = express()
const port = Number(process.env.CONTACT_API_PORT || 8787)
const trustProxy = process.env.TRUST_PROXY === 'true'
const allowedOrigins = (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

const COOLDOWN_MS = 60_000
const RATE_WINDOW_MS = 15 * 60_000
const RATE_MAX_REQUESTS = 20
const MIN_FILL_MS = 4_000

const submitHistory = new Map()
const rateWindow = new Map()

const contactSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z.string().trim().email().max(150),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  company: z.string().trim().max(150).optional().or(z.literal('')),
  message: z.string().trim().min(20).max(3000),
  form_started_at: z.coerce.number().int().positive(),
  company_website: z.string().optional().default(''),
})
const appointmentSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z.string().trim().email().max(150),
  phone: z.string().trim().min(8).max(30),
  company: z.string().trim().max(150).optional().or(z.literal('')),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  message: z.string().trim().min(10).max(3000),
  source: z.string().trim().max(80).optional().default('appointment_modal'),
})

if (trustProxy) app.set('trust proxy', 1)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
      return callback(new Error('Origin not allowed by CORS'))
    },
    methods: ['POST', 'GET'],
  }),
)
app.use(express.json({ limit: '64kb' }))

function getClientIp(req) {
  if (trustProxy) {
    const xff = req.headers['x-forwarded-for']
    if (typeof xff === 'string' && xff.length) return xff.split(',')[0].trim()
  }
  return req.ip || req.socket.remoteAddress || 'unknown'
}

setInterval(() => {
  const now = Date.now()
  for (const [ip, state] of rateWindow.entries()) {
    if (now - state.startAt > RATE_WINDOW_MS * 2) rateWindow.delete(ip)
  }
  for (const [ip, timestamp] of submitHistory.entries()) {
    if (now - timestamp > COOLDOWN_MS * 2) submitHistory.delete(ip)
  }
}, 5 * 60_000).unref()

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/contact', async (req, res) => {
  const ip = getClientIp(req)
  const now = Date.now()

  const rateState = rateWindow.get(ip) || { count: 0, startAt: now }
  if (now - rateState.startAt > RATE_WINDOW_MS) {
    rateState.count = 0
    rateState.startAt = now
  }
  rateState.count += 1
  rateWindow.set(ip, rateState)
  if (rateState.count > RATE_MAX_REQUESTS) {
    return res.status(429).json({ message: 'Trop de requetes. Reessayez plus tard.' })
  }

  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ message: 'Payload invalide.' })
  }

  const payload = parsed.data
  if (payload.company_website) {
    return res.status(202).json({ message: 'Demande prise en compte.' })
  }
  if (now - payload.form_started_at < MIN_FILL_MS) {
    return res.status(400).json({ message: 'Soumission trop rapide detectee.' })
  }
  const lastSubmitAt = submitHistory.get(ip) || 0
  if (now - lastSubmitAt < COOLDOWN_MS) {
    return res.status(429).json({ message: 'Merci de patienter avant un nouvel envoi.' })
  }
  submitHistory.set(ip, now)

  const forwardEndpoint = process.env.CONTACT_FORWARD_ENDPOINT
  if (forwardEndpoint) {
    try {
      const response = await fetch(forwardEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          company: payload.company,
          message: payload.message,
          source: 'website',
          received_at: new Date(now).toISOString(),
        }),
      })
      if (!response.ok) {
        return res.status(502).json({ message: 'Erreur de transmission du message.' })
      }
    } catch {
      return res.status(502).json({ message: 'Service de contact indisponible.' })
    }
  } else {
    console.log('[contact] Message recu:', {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      message_preview: payload.message.slice(0, 120),
    })
  }

  return res.status(200).json({ message: 'Demande envoyee avec succes.' })
})

app.post('/api/appointments', async (req, res) => {
  const ip = getClientIp(req)
  const now = Date.now()

  const rateState = rateWindow.get(ip) || { count: 0, startAt: now }
  if (now - rateState.startAt > RATE_WINDOW_MS) {
    rateState.count = 0
    rateState.startAt = now
  }
  rateState.count += 1
  rateWindow.set(ip, rateState)
  if (rateState.count > RATE_MAX_REQUESTS) {
    return res.status(429).json({ message: 'Trop de requetes. Reessayez plus tard.' })
  }

  const parsed = appointmentSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ message: 'Payload invalide.' })
  }

  const payload = parsed.data
  const lastSubmitAt = submitHistory.get(ip) || 0
  if (now - lastSubmitAt < COOLDOWN_MS) {
    return res.status(429).json({ message: 'Merci de patienter avant un nouvel envoi.' })
  }
  submitHistory.set(ip, now)

  const forwardEndpoint = process.env.APPOINTMENT_FORWARD_ENDPOINT || process.env.CONTACT_FORWARD_ENDPOINT
  if (forwardEndpoint) {
    try {
      const response = await fetch(forwardEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          company: payload.company,
          message: payload.message,
          date: payload.date,
          time: payload.time,
          source: payload.source,
          received_at: new Date(now).toISOString(),
        }),
      })
      if (!response.ok) {
        return res.status(502).json({ message: 'Erreur de transmission de la demande.' })
      }
    } catch {
      return res.status(502).json({ message: 'Service de rendez-vous indisponible.' })
    }
  } else {
    console.log('[appointment] Demande recue:', {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      date: payload.date,
      time: payload.time,
      message_preview: payload.message.slice(0, 120),
    })
  }

  return res.status(200).json({ message: 'Demande de rendez-vous envoyee avec succes.' })
})

app.listen(port, () => {
  console.log(`Contact API running on http://localhost:${port}`)
})
