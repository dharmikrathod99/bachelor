import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('rp_admin_token')?.value
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000'
    const { type, id } = (await req.json()) as { type: 'session' | 'enquiry'; id: string }
    const endpoint = type === 'session' ? 'sessions' : 'enquiries'
    const res = await fetch(`${backendUrl}/api/admin/${endpoint}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: 'Backend server unreachable.' }, { status: 502 })
  }
}
