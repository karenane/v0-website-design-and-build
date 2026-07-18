/**
 * Persistence for access-code usage + revocation + admin extensions.
 *
 * Backend is chosen at runtime:
 *   • Redis (TCP, via ioredis) — when a redis:// / rediss:// connection string is
 *     present (karenane_REDIS_URL, KV_URL, or any *_URL holding one). Durable and shared
 *     across all serverless instances. This is what makes the admin dashboard's
 *     Last Used / Time Remaining / Revoke / Extend real and live in production.
 *     The Vercel "Redis" Marketplace integration injects karenane_REDIS_URL.
 *   • In-memory Map — fallback for local dev with no Redis configured. Resets on
 *     restart and is NOT shared across serverless instances, so on Vercel it
 *     behaves inconsistently. The dashboard surfaces a warning in this mode.
 *
 * NOTE: we use ioredis (a TCP client) — NOT @upstash/redis (REST). A redis:// URL
 * is a TCP endpoint and cannot be consumed by the REST client.
 *
 * Server-only. Never imported by a client component.
 */

import Redis from 'ioredis'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { canonicalizeCode, hashCode } from './hash-code'

const HOUR_MS = 3_600_000
const KEY = (hash: string) => `tarie:code:${hash}`

export type StoreBackend = 'redis' | 'memory'

// Resolve a TCP Redis connection string. Different Vercel integrations inject it
// under different names: the "Redis" Marketplace integration uses karenane_REDIS_URL;
// legacy Vercel KV uses KV_URL. Try the known names, then auto-detect any *_URL
// whose value is a redis:// / rediss:// connection string.
function resolveRedisUrl(): string | undefined {
  const env = process.env
  for (const key of ['karenane_REDIS_URL', 'KV_URL']) {
    const v = env[key]
    if (v && /^rediss?:\/\//.test(v)) return v
  }
  for (const [key, val] of Object.entries(env)) {
    if (typeof val === 'string' && /URL$/.test(key) && /^rediss?:\/\//.test(val)) return val
  }
  return undefined
}

const redisUrl = resolveRedisUrl()
const redisConfigured = !!redisUrl

export const STORE_BACKEND: StoreBackend = redisConfigured ? 'redis' : 'memory'

// Module-scoped singleton, reused across warm serverless invocations.
// lazyConnect: the socket only opens on the first command at runtime — never at
// build time — so static analysis / SSG never tries to dial Redis.
const redis = redisConfigured
  ? new Redis(redisUrl!, {
      lazyConnect: true,
      maxRetriesPerRequest: 3,
      connectTimeout: 8000,
      enableReadyCheck: true,
      retryStrategy: (times) => Math.min(times * 200, 2000),
    })
  : null

// ioredis auto-reconnects; swallow transient socket errors so they don't crash
// the function as unhandled events (we still surface them in logs).
redis?.on('error', (e: Error) => {
  console.error('[access store] redis error:', e.message)
})

/** Redis-related env var KEY names present at runtime — for the admin dashboard's
 *  diagnostics only (names, never values). */
export const REDIS_ENV_KEYS: string[] = Object.keys(process.env).filter((k) =>
  /upstash|redis|kv/i.test(k),
)

// In-memory fallback (module-scoped; survives within a single server process).
const mem = new Map<string, CodeMeta>()

export interface CodeMeta {
  firstUsedAt: number | null
  lastUsedAt: number | null
  useCount: number
  /** Current window expiry (mutated by Extend), or null if never opened. */
  expiresAt: number | null
  revoked: boolean
  /** When the visitor last asked the owner for more time, or null if no pending
   *  request. Cleared automatically once the owner extends, or the visitor gets
   *  back in on their own. Surfaced in the admin dashboard. */
  extensionRequestedAt: number | null
  /** Optional note the visitor attached to the request (who they are / why). */
  extensionNote: string | null
}

function emptyMeta(): CodeMeta {
  return {
    firstUsedAt: null,
    lastUsedAt: null,
    useCount: 0,
    expiresAt: null,
    revoked: false,
    extensionRequestedAt: null,
    extensionNote: null,
  }
}

function num(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function parseMeta(raw: Record<string, unknown> | null): CodeMeta {
  if (!raw || Object.keys(raw).length === 0) return emptyMeta()
  const note = typeof raw.extensionNote === 'string' ? raw.extensionNote : ''
  return {
    firstUsedAt: num(raw.firstUsedAt),
    lastUsedAt: num(raw.lastUsedAt),
    useCount: num(raw.useCount) ?? 0,
    expiresAt: num(raw.expiresAt),
    revoked: String(raw.revoked) === '1' || raw.revoked === true,
    extensionRequestedAt: num(raw.extensionRequestedAt),
    extensionNote: note === '' ? null : note,
  }
}

function serializeMeta(meta: CodeMeta): Record<string, string | number> {
  return {
    firstUsedAt: meta.firstUsedAt ?? '',
    lastUsedAt: meta.lastUsedAt ?? '',
    useCount: meta.useCount,
    expiresAt: meta.expiresAt ?? '',
    revoked: meta.revoked ? '1' : '0',
    extensionRequestedAt: meta.extensionRequestedAt ?? '',
    extensionNote: meta.extensionNote ?? '',
  }
}

async function readRaw(hash: string): Promise<CodeMeta> {
  if (!redis) return { ...(mem.get(hash) ?? emptyMeta()) }
  const raw = await redis.hgetall(KEY(hash)) // {} when the key is absent
  return parseMeta(raw)
}

async function writeRaw(hash: string, meta: CodeMeta): Promise<void> {
  if (!redis) {
    mem.set(hash, { ...meta })
    return
  }
  await redis.hset(KEY(hash), serializeMeta(meta))
}

export async function getMeta(hash: string): Promise<CodeMeta> {
  return readRaw(hash)
}

/** Batch-read metadata for many hashes (pipelined on Redis). */
export async function listMeta(hashes: readonly string[]): Promise<Record<string, CodeMeta>> {
  const out: Record<string, CodeMeta> = {}
  if (!redis) {
    for (const h of hashes) out[h] = { ...(mem.get(h) ?? emptyMeta()) }
    return out
  }
  const pipe = redis.pipeline()
  hashes.forEach((h) => pipe.hgetall(KEY(h)))
  // ioredis pipeline results are [error, value] tuples.
  const results = (await pipe.exec()) as Array<[Error | null, Record<string, string> | null]> | null
  hashes.forEach((h, i) => {
    const entry = results?.[i]
    const raw = entry && !entry[0] ? entry[1] : null
    out[h] = parseMeta(raw)
  })
  return out
}

/**
 * Record a (valid, non-revoked) use. Reuses the active window if one is live,
 * otherwise opens a fresh one. Mirrors the original gate's reset-after-expiry
 * behaviour, now tracked server-side.
 */
export async function recordUse(
  hash: string,
  validityHours: number,
): Promise<{ expiresAt: number; revoked: boolean }> {
  const meta = await readRaw(hash)
  if (meta.revoked) return { expiresAt: meta.expiresAt ?? 0, revoked: true }

  const now = Date.now()
  const active = meta.expiresAt !== null && meta.expiresAt > now
  if (!active) {
    meta.firstUsedAt = meta.firstUsedAt ?? now
    meta.expiresAt = now + validityHours * HOUR_MS
  }
  meta.lastUsedAt = now
  meta.useCount += 1
  // They got back in on their own — any pending "more time" request is moot.
  meta.extensionRequestedAt = null
  meta.extensionNote = null
  await writeRaw(hash, meta)
  return { expiresAt: meta.expiresAt!, revoked: false }
}

export async function revoke(hash: string): Promise<void> {
  const meta = await readRaw(hash)
  meta.revoked = true
  await writeRaw(hash, meta)
}

export async function restore(hash: string): Promise<void> {
  const meta = await readRaw(hash)
  meta.revoked = false
  await writeRaw(hash, meta)
}

/** Add time to the current window (extends from now if expired/unused). Granting
 *  more time also clears any pending extension request — it's been answered. */
export async function extend(hash: string, ms: number): Promise<{ expiresAt: number }> {
  const meta = await readRaw(hash)
  const now = Date.now()
  const base = Math.max(now, meta.expiresAt ?? 0)
  meta.expiresAt = base + ms
  meta.extensionRequestedAt = null
  meta.extensionNote = null
  await writeRaw(hash, meta)
  return { expiresAt: meta.expiresAt }
}

/**
 * Record a visitor's request for more viewing time, keyed to the code hash from
 * their (now-expired but still-valid) session cookie. Surfaces in the admin
 * dashboard, where the owner answers it with Extend. Never opens a window itself
 * and never touches a revoked flag — it's purely a flag + optional note.
 */
export async function requestExtension(
  hash: string,
  note: string | null,
): Promise<{ requestedAt: number }> {
  const meta = await readRaw(hash)
  const now = Date.now()
  meta.extensionRequestedAt = now
  meta.extensionNote = note && note.trim() ? note.trim().slice(0, 200) : null
  await writeRaw(hash, meta)
  return { requestedAt: now }
}

/** Dismiss a pending extension request without granting time (declined / handled). */
export async function clearExtensionRequest(hash: string): Promise<void> {
  const meta = await readRaw(hash)
  meta.extensionRequestedAt = null
  meta.extensionNote = null
  await writeRaw(hash, meta)
}

/* ── Local-only masked-code labels ───────────────────────────────────────────
 * The deployed server has no raw codes (access-codes.private.json is gitignored
 * and never deployed), so the dashboard normally identifies codes by a hash
 * prefix. When running locally with the private file present, we enrich rows
 * with the real masked code (first 8 chars shown). Cached for the process. */

let labelsPromise: Promise<Record<string, string>> | null = null

export function loadCodeLabels(): Promise<Record<string, string>> {
  if (!labelsPromise) labelsPromise = buildLabels()
  return labelsPromise
}

function mask(code: string): string {
  const visible = 8
  if (code.length <= visible) return code
  return code.slice(0, visible) + '•'.repeat(code.length - visible)
}

async function buildLabels(): Promise<Record<string, string>> {
  try {
    const path = resolve(process.cwd(), 'access-codes.private.json')
    const json = JSON.parse(await readFile(path, 'utf8')) as {
      salt?: string
      standard?: { codes?: string[] }
      extended?: { codes?: string[] }
    }
    const salt = json.salt
    if (!salt) return {}
    const codes = [...(json.standard?.codes ?? []), ...(json.extended?.codes ?? [])]
    const out: Record<string, string> = {}
    for (const code of codes) {
      const h = await hashCode(canonicalizeCode(code), salt)
      out[h] = mask(code)
    }
    return out
  } catch {
    // No private file (e.g. production) — fall back to hash-prefix labels.
    return {}
  }
}
