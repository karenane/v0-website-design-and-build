/**
 * Persistence for access-code usage + revocation + admin extensions.
 *
 * Backend is chosen at runtime:
 *   • Upstash Redis  — when UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
 *     are set. Durable, shared across all serverless instances. This is what
 *     makes the admin dashboard's Last Used / Time Remaining / Revoke / Extend
 *     real and live in production.
 *   • In-memory Map  — fallback for local dev with no Redis configured. Resets
 *     on restart and is NOT shared across serverless instances, so on Vercel it
 *     behaves inconsistently. The dashboard surfaces a warning in this mode.
 *
 * Server-only. Never imported by a client component.
 */

import { Redis } from '@upstash/redis'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { canonicalizeCode, hashCode } from './hash-code'

const HOUR_MS = 3_600_000
const KEY = (hash: string) => `tarie:code:${hash}`

export type StoreBackend = 'redis' | 'memory'

// Accept both the native Upstash integration (UPSTASH_REDIS_REST_*) and the
// Vercel KV / Marketplace naming (KV_REST_API_*) — the same Upstash database is
// injected under different var names depending on how it was connected.
const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN

const redisConfigured = !!redisUrl && !!redisToken

export const STORE_BACKEND: StoreBackend = redisConfigured ? 'redis' : 'memory'

const redis = redisConfigured ? new Redis({ url: redisUrl!, token: redisToken! }) : null

// In-memory fallback (module-scoped; survives within a single server process).
const mem = new Map<string, CodeMeta>()

export interface CodeMeta {
  firstUsedAt: number | null
  lastUsedAt: number | null
  useCount: number
  /** Current window expiry (mutated by Extend), or null if never opened. */
  expiresAt: number | null
  revoked: boolean
}

function emptyMeta(): CodeMeta {
  return { firstUsedAt: null, lastUsedAt: null, useCount: 0, expiresAt: null, revoked: false }
}

function num(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function parseMeta(raw: Record<string, unknown> | null): CodeMeta {
  if (!raw || Object.keys(raw).length === 0) return emptyMeta()
  return {
    firstUsedAt: num(raw.firstUsedAt),
    lastUsedAt: num(raw.lastUsedAt),
    useCount: num(raw.useCount) ?? 0,
    expiresAt: num(raw.expiresAt),
    revoked: String(raw.revoked) === '1' || raw.revoked === true,
  }
}

function serializeMeta(meta: CodeMeta): Record<string, string | number> {
  return {
    firstUsedAt: meta.firstUsedAt ?? '',
    lastUsedAt: meta.lastUsedAt ?? '',
    useCount: meta.useCount,
    expiresAt: meta.expiresAt ?? '',
    revoked: meta.revoked ? '1' : '0',
  }
}

async function readRaw(hash: string): Promise<CodeMeta> {
  if (!redis) return { ...(mem.get(hash) ?? emptyMeta()) }
  const raw = await redis.hgetall<Record<string, unknown>>(KEY(hash))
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
  const results = (await pipe.exec()) as Array<Record<string, unknown> | null>
  hashes.forEach((h, i) => {
    out[h] = parseMeta(results[i] ?? null)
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

/** Add time to the current window (extends from now if expired/unused). */
export async function extend(hash: string, ms: number): Promise<{ expiresAt: number }> {
  const meta = await readRaw(hash)
  const now = Date.now()
  const base = Math.max(now, meta.expiresAt ?? 0)
  meta.expiresAt = base + ms
  await writeRaw(hash, meta)
  return { expiresAt: meta.expiresAt }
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
