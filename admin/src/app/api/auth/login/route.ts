import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000'
    const body = await req.json()

    const res = await fetch(`${backendUrl}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const data = (await res.json()) as { ok?: boolean; token?: string; error?: string }
    if (!res.ok || !data.token) {
      return NextResponse.json(
        { ok: false, error: data.error || 'Invalid credentials.' },
        { status: res.status }
      )
    }

    const response = NextResponse.json({ ok: true })
    response.cookies.set('rp_admin_token', data.token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12,
    })
    return response
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Backend server unreachable.' },
      { status: 502 }
    )
  }
}
