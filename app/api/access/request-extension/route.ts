import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import {
  ACCESS_COOKIE,
  ADMIN_ACCESS_HASH,
  ALL_HASHES,
  verifyToken,
  type AccessPayload,
} from '@/lib/access/server'
import { getMeta, requestExtension } from '@/lib/access/store'
import { originFrom, sendAccessNotification } from '@/lib/access/notify'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Ignore repeat clicks within this window so we don't spam the store / dashboard.
const DEBOUNCE_MS = 60_000
const MAX_NOTE = 200

function sanitizeNote(input: unknown): string | null {
  if (typeof input !== 'string') return null
  // Replace control chars (incl. newlines/tabs) with spaces, collapse runs of
  // whitespace, trim, then cap length. Done char-by-char to avoid embedding raw
  // control bytes in source.
  let stripped = ''
  for (const ch of input) {
    const code = ch.codePointAt(0) ?? 0
    stripped += code < 0x20 || code === 0x7f ? ' ' : ch
  }
  const cleaned = stripped.replace(/\s+/g, ' ').trim()
  return cleaned ? cleaned.slice(0, MAX_NOTE) : null
}

/**
 * POST { note? } → record a request for more viewing time, keyed to the code in
 * the caller's session cookie. The cookie outlives the access *window* (14-day
 * token vs 5/12-hour window), so an expired visitor is still identifiable here.
 * The owner answers from /admin/codes with Extend, which flows back to the
 * visitor automatically via /api/access/session polling.
 */
export async function POST(request: Request) {
  const store = await cookies()
  const payload = verifyToken<AccessPayload>(store.get(ACCESS_COOKIE)?.value)
  if (!payload?.h) {
    return NextResponse.json({ ok: false, reason: 'no-session' }, { status: 401 })
  }

  // Owner (admin-password) sessions hold the password already — nothing to track,
  // and the sentinel hash isn't a real code the dashboard lists. No-op, succeed.
  if (payload.h === ADMIN_ACCESS_HASH || !ALL_HASHES.includes(payload.h)) {
    return NextResponse.json({ ok: true, noop: true })
  }

  let body: { note?: unknown } = {}
  try {
    body = await request.json()
  } catch {
    // Note is optional — tolerate an empty/invalid body.
  }
  const note = sanitizeNote(body?.note)

  const meta = await getMeta(payload.h)
  if (meta.extensionRequestedAt && Date.now() - meta.extensionRequestedAt < DEBOUNCE_MS) {
    return NextResponse.json({ ok: true, requestedAt: meta.extensionRequestedAt, deduped: true })
  }

  const { requestedAt } = await requestExtension(payload.h, note)

  // Email the owner so they can extend without watching the dashboard. The
  // request is already recorded above, so this is a best-effort side-channel —
  // a relay failure must not fail the request.
  await sendAccessNotification(request, {
    subject: 'Tarié access — more time requested',
    fields: {
      Code: `${payload.h.slice(0, 12)}… (${payload.t})`,
      Note: note || '(none)',
      Requested: new Date(requestedAt).toISOString(),
      Manage: `${originFrom(request)}/admin/codes`,
    },
  })

  return NextResponse.json({ ok: true, requestedAt })
}
