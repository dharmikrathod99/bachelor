import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

export function requireInternalKey(req: Request, res: Response, next: NextFunction) {
  const expected = process.env.INTERNAL_INGEST_KEY
  const provided = req.header('x-internal-key')
  if (!expected || provided !== expected) {
    res.status(401).json({ error: 'Unauthorized internal request.' })
    return
  }
  next()
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const secret = process.env.JWT_SECRET
  const auth = req.header('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : ''

  if (!secret || !token) {
    res.status(401).json({ error: 'Authentication required.' })
    return
  }

  try {
    const decoded = jwt.verify(token, secret) as { role?: string }
    if (decoded.role !== 'admin') {
      res.status(403).json({ error: 'Forbidden.' })
      return
    }
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired session.' })
  }
}
