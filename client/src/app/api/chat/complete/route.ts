import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const serverUrl = process.env.SERVER_URL || 'http://localhost:5000'
    const internalKey = process.env.INTERNAL_INGEST_KEY || ''

    const body = (await req.json()) as {
      sessionId?: string
      messages?: Array<{ role: 'user' | 'assistant'; text: string }>
      status?: 'active' | 'completed'
    }

    if (!body.sessionId || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json({ ok: false }, { status: 400 })
    }

    const res = await fetch(`${serverUrl}/api/internal/chat-summary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-internal-key': internalKey,
      },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      return NextResponse.json({ ok: false }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 })
  }
}
