import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import {
  ADMIN_COOKIE,
  ADMIN_TTL_MS,
  adminPasswordConfigured,
  checkAdminPassword,
  cookieOptions,
  signToken,
  verifyAdmin,
} from '@/lib/access/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/* Best-effort in-memory login throttle (per process). Real protection would use
 * the datastore, but this blunts casual brute force on a single instance. */
const attempts = new Map<string, { count: number; first: number }>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_ATTEMPTS = 10

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const rec = attempts.get(ip)
  if (!rec || now - rec.first > WINDOW_MS) {
    attempts.set(ip, { count: 1, first: now })
    return false
  }
  rec.count += 1
  return rec.count > MAX_ATTEMPTS
}

/** GET → { authed } for the current cookie. */
export async function GET() {
  const store = await cookies()
  return NextResponse.json({
    authed: verifyAdmin(store.get(ADMIN_COOKIE)?.value),
    configured: adminPasswordConfigured(),
  })
}

/** POST { password } → sign in. */
export async function POST(request: Request) {
  if (!adminPasswordConfigured()) {
    return NextResponse.json(
      { ok: false, reason: 'not-configured' },
      { status: 503 },
    )
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local'
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, reason: 'rate-limited' }, { status: 429 })
  }

  let body: { password?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  if (!checkAdminPassword(body?.password)) {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 401 })
  }

  const token = signToken({ r: 'admin', exp: Date.now() + ADMIN_TTL_MS })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, token, cookieOptions(ADMIN_TTL_MS))
  return res
}

/** DELETE → sign out. */
export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, '', { ...cookieOptions(0), maxAge: 0 })
  return res
}
