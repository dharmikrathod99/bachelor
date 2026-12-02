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

    // TODO: Connect to Resend, Nodemailer, or CRM webhook (e.g. HubSpot / Airtable)
    console.info('[Contact Lead]', {
      name,
      email,
      phone: body.phone || '',
      website: body.website || '',
      city,
      serviceType: body.serviceType || '',
      message: body.message || '',
      receivedAt: new Date().toISOString(),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    )
  }
}
