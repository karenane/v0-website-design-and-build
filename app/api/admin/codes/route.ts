import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import {
  ADMIN_COOKIE,
  ALL_HASHES,
  UNLIMITED_ACCESS_HASH,
  tierForHash,
  validityHoursFor,
  verifyAdmin,
  type Tier,
} from '@/lib/access/server'
import {
  REDIS_ENV_KEYS,
  STORE_BACKEND,
  clearExtensionRequest,
  extend,
  listMeta,
  loadCodeLabels,
  revoke,
  restore,
  type CodeMeta,
} from '@/lib/access/store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const HOUR_MS = 3_600_000

type CodeStatus = 'active' | 'expired' | 'unused' | 'revoked'

function statusOf(meta: CodeMeta, now: number): CodeStatus {
  if (meta.revoked) return 'revoked'
  if (meta.expiresAt && meta.expiresAt > now) return 'active'
  if (meta.firstUsedAt) return 'expired'
  return 'unused'
}

async function ensureAdmin(): Promise<boolean> {
  const store = await cookies()
  return verifyAdmin(store.get(ADMIN_COOKIE)?.value)
}

/** GET → full code list + summary stats. */
export async function GET() {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, reason: 'unauthorized' }, { status: 401 })
  }

  const [metas, labels] = await Promise.all([listMeta(ALL_HASHES), loadCodeLabels()])
  const now = Date.now()

  const codes = ALL_HASHES.map((hash) => {
    const tier = tierForHash(hash) as Tier
    const meta = metas[hash]
    const status = statusOf(meta, now)
    return {
      id: hash.slice(0, 10),
      hash,
      label:
        hash === UNLIMITED_ACCESS_HASH ? 'UNLIMITED' : (labels[hash] ?? `#${hash.slice(0, 8)}`),
      tier,
      validityHours: validityHoursFor(tier),
      status,
      firstUsedAt: meta.firstUsedAt,
      lastUsedAt: meta.lastUsedAt,
      useCount: meta.useCount,
      expiresAt: meta.expiresAt,
      extensionRequestedAt: meta.extensionRequestedAt,
      extensionNote: meta.extensionNote,
    }
  })

  const stats = {
    total: codes.length,
    used: codes.filter((c) => c.firstUsedAt !== null).length,
    active: codes.filter((c) => c.status === 'active').length,
    unused: codes.filter((c) => c.status === 'unused').length,
    revoked: codes.filter((c) => c.status === 'revoked').length,
    requests: codes.filter((c) => c.extensionRequestedAt !== null).length,
  }

  return NextResponse.json({
    ok: true,
    backend: STORE_BACKEND,
    labelsResolved: Object.keys(labels).length > 0,
    redisEnvKeys: REDIS_ENV_KEYS,
    stats,
    codes,
  })
}

/** POST { hash, action, hours? } → mutate one code. */
export async function POST(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, reason: 'unauthorized' }, { status: 401 })
  }

  let body: { hash?: unknown; action?: unknown; hours?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  const hash = String(body?.hash ?? '')
  const action = String(body?.action ?? '')
  if (!ALL_HASHES.includes(hash)) {
    return NextResponse.json({ ok: false, reason: 'unknown-code' }, { status: 400 })
  }

  switch (action) {
    case 'revoke':
      await revoke(hash)
      break
    case 'restore':
      await restore(hash)
      break
    case 'extend': {
      const hours = Number(body?.hours)
      if (hours !== 5 && hours !== 12) {
        return NextResponse.json({ ok: false, reason: 'bad-hours' }, { status: 400 })
      }
      await extend(hash, hours * HOUR_MS)
      break
    }
    case 'dismiss-request':
      await clearExtensionRequest(hash)
      break
    default:
      return NextResponse.json({ ok: false, reason: 'bad-action' }, { status: 400 })
  }

  return NextResponse.json({ ok: true })
}
