import { NextResponse } from 'next/server'

interface ContactPayload {
  name?: string
  email?: string
  phone?: string
  website?: string
  city?: string
  serviceType?: string
  message?: string
  companyFax?: string // honeypot
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload

    // Honeypot spam check: silently succeed without processing
    if (body.companyFax && body.companyFax.trim().length > 0) {
      return NextResponse.json({ ok: true })
    }

    const name = (body.name || '').trim()
    const email = (body.email || '').trim()
    const city = (body.city || '').trim()

    if (!name || !email || !city) {
      return NextResponse.json(
        { ok: false, error: 'Name, email, and city are required.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    // Forward lead to private backend server (MongoDB)
    const serverUrl = process.env.SERVER_URL || 'http://localhost:5000'
    const internalKey = process.env.INTERNAL_INGEST_KEY || ''
    if (internalKey) {
      const backendRes = await fetch(`${serverUrl}/api/internal/enquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-internal-key': internalKey,
        },
        body: JSON.stringify({
          name,
          email,
          phone: (body.phone || '').trim(),
          website: (body.website || '').trim(),
          city,
          serviceType: (body.serviceType || 'General Inquiry').trim(),
          message: (body.message || '').trim(),
          source: body.serviceType === 'AI Chatbot Enquiry' ? 'chatbot' : 'contact-form',
        }),
      })

      if (!backendRes.ok) {
        const errData = (await backendRes.json().catch(() => ({}))) as { error?: string }
        return NextResponse.json(
          { ok: false, error: errData.error || 'Failed to save your enquiry.' },
          { status: 502 }
        )
      }
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    )
  }
}
