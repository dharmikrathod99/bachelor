import 'dotenv/config'
import dns from 'node:dns'
import express from 'express'

dns.setServers(['8.8.8.8', '1.1.1.1'])
import cors from 'cors'
import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
import { ChatSession } from './models/ChatSession.js'
import { LeadEnquiry } from './models/LeadEnquiry.js'
import { RankSnapshot } from './models/RankSnapshot.js'
import { requireAdminAuth, requireInternalKey } from './middleware/auth.js'
import { summarizeConversation } from './services/summarizeChat.js'
import {
  checkGoogleRankForKeyword,
  DEFAULT_TRACKED_KEYWORDS,
} from './services/googleRank.js'

const app = express()
const port = Number(process.env.PORT || 5000)

const parseOrigins = (raw: string | undefined, fallback: string) =>
  (raw || fallback)
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)

const allowedOrigins = [
  ...parseOrigins(process.env.ADMIN_ORIGIN, 'http://localhost:3001'),
  ...parseOrigins(process.env.CLIENT_ORIGIN, 'http://localhost:3000'),
]

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
)
app.use(express.json({ limit: '1mb' }))

let dbConnected = false

async function connectMongo() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.warn('[server] MONGODB_URI is not set in .env')
    return
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    dbConnected = true
    console.log('[server] Connected to MongoDB')
  } catch (err) {
    dbConnected = false
    console.error('[server] MongoDB connection failed:', err instanceof Error ? err.message : err)
  }
}

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    dbConnected,
    googleSearchConfigured: Boolean(
      process.env.GOOGLE_CSE_API_KEY && process.env.GOOGLE_CSE_CX
    ),
  })
})

// Internal endpoint called by Next.js client when chatbot conversation ends or updates
app.post('/api/internal/chat-summary', requireInternalKey, async (req, res) => {
  try {
    if (!dbConnected) {
      res.status(503).json({ error: 'Database unavailable.' })
      return
    }

    const { sessionId, messages, status } = req.body as {
      sessionId?: string
      messages?: Array<{ role: 'user' | 'assistant'; text: string }>
      status?: 'active' | 'completed'
    }

    if (!sessionId || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'sessionId and non-empty messages are required.' })
      return
    }

    const summary = await summarizeConversation(messages)

    const doc = await ChatSession.findOneAndUpdate(
      { sessionId },
      {
        sessionId,
        messages: messages.map((m) => ({
          role: m.role,
          text: m.text,
          timestamp: new Date(),
        })),
        summary,
        status: status === 'active' ? 'active' : 'completed',
      },
      { upsert: true, new: true }
    )

    res.json({ ok: true, id: doc._id, summary })
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to save chat summary.',
    })
  }
})

// Internal endpoint called by Next.js client for contact / quick enquiry leads
app.post('/api/internal/enquiry', requireInternalKey, async (req, res) => {
  try {
    if (!dbConnected) {
      res.status(503).json({ error: 'Database unavailable.' })
      return
    }

    const body = req.body as {
      name?: string
      email?: string
      phone?: string
      website?: string
      city?: string
      serviceType?: string
      message?: string
      source?: 'chatbot' | 'contact-form'
    }

    if (!body.name || !body.email || !body.city) {
      res.status(400).json({ error: 'name, email, and city are required.' })
      return
    }

    const doc = await LeadEnquiry.create({
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      website: body.website || '',
      city: body.city,
      serviceType: body.serviceType || 'General Inquiry',
      message: body.message || '',
      source: body.source === 'chatbot' ? 'chatbot' : 'contact-form',
    })

    res.json({ ok: true, id: doc._id })
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to save enquiry.',
    })
  }
})

// Private Admin Login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body as { username?: string; password?: string }
  const expectedUser = process.env.ADMIN_USERNAME
  const expectedPass = process.env.ADMIN_PASSWORD
  const secret = process.env.JWT_SECRET

  if (!expectedUser || !expectedPass || !secret) {
    res.status(500).json({ error: 'Admin credentials not configured in server .env.' })
    return
  }

  if (username !== expectedUser || password !== expectedPass) {
    res.status(401).json({ error: 'Invalid username or password.' })
    return
  }

  const token = jwt.sign({ role: 'admin', username }, secret, { expiresIn: '12h' })
  res.json({ ok: true, token })
})

// Private Admin Overview (Chat summaries + Enquiries + Google Ranks)
app.get('/api/admin/overview', requireAdminAuth, async (_req, res) => {
  try {
    const googleConfigured = Boolean(
      process.env.GOOGLE_CSE_API_KEY && process.env.GOOGLE_CSE_CX
    )
    const domain = process.env.SITE_DOMAIN || 'bachelor.com'

    if (!dbConnected) {
      res.json({
        ok: true,
        dbConnected: false,
        googleConfigured,
        domain,
        sessions: [],
        enquiries: [],
        ranks: [],
      })
      return
    }

    const [sessions, enquiries, ranks] = await Promise.all([
      ChatSession.find().sort({ updatedAt: -1 }).limit(100).lean(),
      LeadEnquiry.find().sort({ createdAt: -1 }).limit(200).lean(),
      RankSnapshot.find().sort({ checkedAt: -1 }).limit(30).lean(),
    ])

    res.json({
      ok: true,
      dbConnected: true,
      googleConfigured,
      domain,
      sessions,
      enquiries,
      ranks,
    })
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to load admin overview.',
    })
  }
})

// Live Google Rank Checker for website pages
app.post('/api/admin/ranks/check', requireAdminAuth, async (req, res) => {
  try {
    const apiKey = process.env.GOOGLE_CSE_API_KEY
    const cx = process.env.GOOGLE_CSE_CX
    const domain = process.env.SITE_DOMAIN || 'bachelor.com'

    if (!apiKey || !cx) {
      res.status(400).json({
        error:
          'Google Custom Search API credentials (GOOGLE_CSE_API_KEY and GOOGLE_CSE_CX) are not configured in server/.env.',
      })
      return
    }

    if (!dbConnected) {
      res.status(503).json({ error: 'Database unavailable.' })
      return
    }

    const { keywords } = req.body as { keywords?: string[] }
    const targetKeywords =
      Array.isArray(keywords) && keywords.length > 0
        ? keywords.slice(0, 10)
        : DEFAULT_TRACKED_KEYWORDS

    const results = []
    for (const kw of targetKeywords) {
      const result = await checkGoogleRankForKeyword(kw, domain, apiKey, cx)
      const saved = await RankSnapshot.findOneAndUpdate(
        { keyword: result.keyword },
        { ...result, checkedAt: new Date() },
        { upsert: true, new: true }
      )
      results.push(saved)
    }

    res.json({ ok: true, ranks: results })
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to check Google rankings.',
    })
  }
})

app.delete('/api/admin/sessions/:id', requireAdminAuth, async (req, res) => {
  if (!dbConnected) {
    res.status(503).json({ error: 'Database unavailable.' })
    return
  }
  await ChatSession.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

app.patch('/api/admin/enquiries/:id', requireAdminAuth, async (req, res) => {
  try {
    if (!dbConnected) {
      res.status(503).json({ error: 'Database unavailable.' })
      return
    }
    const { status } = req.body as { status?: string }
    const allowedStatuses = ['New', 'Contacted', 'In Progress', 'Closed']
    if (!status || !allowedStatuses.includes(status)) {
      res.status(400).json({ error: 'Invalid status value.' })
      return
    }
    const updated = await LeadEnquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!updated) {
      res.status(404).json({ error: 'Enquiry not found.' })
      return
    }
    res.json({ ok: true, enquiry: updated })
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to update enquiry status.',
    })
  }
})

app.delete('/api/admin/enquiries/:id', requireAdminAuth, async (req, res) => {
  if (!dbConnected) {
    res.status(503).json({ error: 'Database unavailable.' })
    return
  }
  await LeadEnquiry.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

connectMongo().finally(() => {
  app.listen(port, () => {
    console.log(`[server] API running on http://localhost:${port}`)
  })
})
