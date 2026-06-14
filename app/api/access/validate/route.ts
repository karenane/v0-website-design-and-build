import { NextResponse } from 'next/server'
import {
  ACCESS_COOKIE,
  ACCESS_COOKIE_TTL_MS,
  cookieOptions,
  hashSubmittedCode,
  saltStatus,
  signToken,
  tierForHash,
  validityHoursFor,
} from '@/lib/access/server'
import { recordUse } from '@/lib/access/store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * POST { code } → validates server-side with the secret salt, records the use in
 * the store, and sets an httpOnly signed session cookie. The raw code is checked
 * only here; it never round-trips back to the client.
 */
export async function POST(request: Request) {
  let body: { code?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  const status = saltStatus()
  if (status !== 'ok') {
    // Salt not set or doesn't match the committed batch — fail closed.
    console.error(
      `[access] ACCESS_CODE_SALT ${status}. Set it (and redeploy) so the gate can validate codes.`,
    )
    return NextResponse.json({ ok: false, reason: 'unavailable' }, { status: 503 })
  }

  const raw = String(body?.code ?? '')
  const hash = await hashSubmittedCode(raw)
  const tier = hash ? tierForHash(hash) : null
  if (!hash || !tier) {
    return NextResponse.json({ ok: false, reason: 'invalid' })
  }

  const { expiresAt, revoked } = await recordUse(hash, validityHoursFor(tier))
  if (revoked) {
    return NextResponse.json({ ok: false, reason: 'revoked' })
  }

  const token = signToken({ h: hash, t: tier, wexp: expiresAt, exp: Date.now() + ACCESS_COOKIE_TTL_MS })
  const res = NextResponse.json({ ok: true, tier, expiresAt })
  res.cookies.set(ACCESS_COOKIE, token, cookieOptions(ACCESS_COOKIE_TTL_MS))
  return res
}
