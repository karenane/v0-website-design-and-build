/**
 * Server-only helpers for the Tarié access gate + admin dashboard.
 *
 * Everything secret stays here: the salt (read from ACCESS_CODE_SALT), the
 * session-signing secret, and the admin-password check. None of this is ever
 * imported by a client component, so it never ships to the browser.
 */

import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { canonicalizeCode, hashCode } from './hash-code'
import {
  SALT_FINGERPRINT,
  STANDARD_HASHES,
  EXTENDED_HASHES,
  STANDARD_VALIDITY_HOURS,
  EXTENDED_VALIDITY_HOURS,
} from './access-hashes'

export type Tier = 'standard' | 'extended'

export const ACCESS_COOKIE = 'tarie_access'
export const ADMIN_COOKIE = 'tarie_admin'

/**
 * Sentinel "hash" baked into the access token when the *owner* unlocks the case
 * study with the admin password (not a distributed code). It can never collide
 * with a real code hash (those are 64-char hex), so the store treats it as an
 * unknown key (empty meta → not revoked) and the session falls back to the
 * window baked into the cookie. That makes the owner's access unrevokable.
 */
export const ADMIN_ACCESS_HASH = 'admin'

/** How long the access cookie persists (the *window* is governed by the store). */
export const ACCESS_COOKIE_TTL_MS = 14 * 24 * 60 * 60 * 1000 // 14 days
/** How long an admin stays signed in. */
export const ADMIN_TTL_MS = 8 * 60 * 60 * 1000 // 8 hours

const HOUR_MS = 3_600_000

const STANDARD = new Set(STANDARD_HASHES)
const EXTENDED = new Set(EXTENDED_HASHES)

/* ── Salt ──────────────────────────────────────────────────────────────────
 * The salt lives only in the environment. We never fall back to a committed
 * value, so a clone without ACCESS_CODE_SALT cannot validate codes. */

export type SaltStatus = 'ok' | 'missing' | 'mismatch'

export function getSalt(): string | null {
  const salt = process.env.ACCESS_CODE_SALT
  return salt && salt.length > 0 ? salt : null
}

/** Confirm the configured salt actually matches the committed hash batch. */
export function saltStatus(): SaltStatus {
  const salt = getSalt()
  if (!salt) return 'missing'
  const fingerprint = createHash('sha256').update(salt, 'utf8').digest('hex')
  return fingerprint === SALT_FINGERPRINT ? 'ok' : 'mismatch'
}

/* ── Tiers ─────────────────────────────────────────────────────────────── */

export function tierForHash(hash: string): Tier | null {
  if (STANDARD.has(hash)) return 'standard'
  if (EXTENDED.has(hash)) return 'extended'
  return null
}

export function validityHoursFor(tier: Tier): number {
  return tier === 'extended' ? EXTENDED_VALIDITY_HOURS : STANDARD_VALIDITY_HOURS
}

export function validityMsFor(tier: Tier): number {
  return validityHoursFor(tier) * HOUR_MS
}

export const ALL_HASHES: readonly string[] = [...STANDARD_HASHES, ...EXTENDED_HASHES]

/** Hash a code the user submitted. Returns null if the salt isn't usable. */
export async function hashSubmittedCode(raw: string): Promise<string | null> {
  if (!canonicalizeCode(raw)) return null
  const salt = getSalt()
  if (!salt) return null
  return hashCode(raw, salt)
}

/* ── Signed tokens (HMAC) used for both cookies ──────────────────────────── */

function sessionSecret(): string {
  // A dedicated secret is best; otherwise reuse the salt (also server-only).
  return process.env.ACCESS_SESSION_SECRET || getSalt() || 'tarie-dev-insecure-secret'
}

function sign(body: string): string {
  return createHmac('sha256', sessionSecret()).update(body).digest('base64url')
}

export function signToken(payload: Record<string, unknown>): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${body}.${sign(body)}`
}

export function verifyToken<T = Record<string, unknown>>(
  token: string | undefined | null,
): T | null {
  if (!token || !token.includes('.')) return null
  const [body, sig] = token.split('.')
  if (!body || !sig) return null
  const expected = sign(body)
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  let payload: unknown
  try {
    payload = JSON.parse(Buffer.from(body, 'base64url').toString())
  } catch {
    return null
  }
  if (
    payload &&
    typeof payload === 'object' &&
    'exp' in payload &&
    typeof (payload as { exp: unknown }).exp === 'number' &&
    Date.now() > (payload as { exp: number }).exp
  ) {
    return null
  }
  return payload as T
}

/* ── Access session payload ──────────────────────────────────────────────── */

export interface AccessPayload {
  /** committed hash of the unlocked code */
  h: string
  /** tier */
  t: Tier
  /** window expiry baked in at validate time (fallback when the store is empty) */
  wexp: number
  /** token expiry */
  exp: number
}

/* ── Admin ─────────────────────────────────────────────────────────────── */

export interface AdminPayload {
  r: 'admin'
  exp: number
}

export function adminPasswordConfigured(): boolean {
  return !!process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length > 0
}

/** Constant-time check of an admin password attempt. */
export function checkAdminPassword(input: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return false
  // Hash both sides to equal-length buffers before comparing (no length leak).
  const a = createHash('sha256').update(String(input)).digest()
  const b = createHash('sha256').update(expected).digest()
  return timingSafeEqual(a, b)
}

export function verifyAdmin(token: string | undefined | null): boolean {
  const payload = verifyToken<AdminPayload>(token)
  return payload?.r === 'admin'
}

/** Cookie options shared by both cookies. */
export function cookieOptions(maxAgeMs: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: Math.floor(maxAgeMs / 1000),
  }
}
