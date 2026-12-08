import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function PATCH(req: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('rp_admin_token')?.value
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000'
    const { id, status } = (await req.json()) as { id?: string; status?: string }
    if (!id || !status) {
      return NextResponse.json({ error: 'id and status are required.' }, { status: 400 })
    }

    const res = await fetch(`${backendUrl}/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: 'Backend server unreachable.' }, { status: 502 })
  }
}
