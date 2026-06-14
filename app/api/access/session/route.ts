import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ACCESS_COOKIE, cookieOptions, verifyToken, type AccessPayload } from '@/lib/access/server'
import { getMeta } from '@/lib/access/store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * GET → is the current browser still unlocked? Re-checks the store on every call
 * so admin Revoke/Extend take effect on the visitor's next load (or tab focus).
 * Falls back to the window baked into the cookie when the store has no record
 * (e.g. the in-memory backend on a fresh serverless instance).
 */
export async function GET() {
  const store = await cookies()
  const payload = verifyToken<AccessPayload>(store.get(ACCESS_COOKIE)?.value)
  if (!payload?.h) return NextResponse.json({ ok: false })

  const meta = await getMeta(payload.h)
  if (meta.revoked) return NextResponse.json({ ok: false, reason: 'revoked' })

  const now = Date.now()
  const expiresAt = meta.expiresAt ?? payload.wexp ?? null
  if (!expiresAt) return NextResponse.json({ ok: false })
  if (expiresAt <= now) return NextResponse.json({ ok: false, reason: 'expired' })

  return NextResponse.json({ ok: true, tier: payload.t, expiresAt })
}

/** DELETE → sign out of the gated content (clears the cookie). */
export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ACCESS_COOKIE, '', { ...cookieOptions(0), maxAge: 0 })
  return res
}
