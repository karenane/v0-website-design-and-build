import { NextResponse } from 'next/server'
import Redis from 'ioredis'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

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

const redis = redisConfigured
  ? new Redis(redisUrl!, {
      lazyConnect: false,
      maxRetriesPerRequest: 3,
      connectTimeout: 8000,
      enableReadyCheck: true,
      retryStrategy: (times) => Math.min(times * 200, 2000),
    })
  : null

redis?.on('error', (e: Error) => {
  console.error('[keepalive] redis error:', e.message)
})

const KEEPALIVE_KEY = 'keepalive:ping'
const KEEPALIVE_TTL_SECONDS = 600

export async function GET() {
  const timestamp = Date.now().toString()

  if (!redis) {
    console.error('[keepalive] Redis not configured — no *_REDIS_URL / KV_URL env var found')
    return NextResponse.json(
      { ok: false, error: 'Redis not configured' },
      { status: 500 },
    )
  }

  try {
    await redis.set(KEEPALIVE_KEY, timestamp, 'EX', KEEPALIVE_TTL_SECONDS)
    const readBack = await redis.get(KEEPALIVE_KEY)

    if (readBack !== timestamp) {
      console.error('[keepalive] GET mismatch — SET wrote', timestamp, 'but GET returned', readBack)
      return NextResponse.json(
        { ok: false, error: 'Read-back mismatch', set: timestamp, get: readBack },
        { status: 500 },
      )
    }

    console.log(`[keepalive] OK — SET + GET confirmed at ${new Date(Number(timestamp)).toISOString()}`)
    return NextResponse.json({ ok: true, ts: Number(timestamp) }, { status: 200 })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[keepalive] Redis command failed:', message)
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 },
    )
  }
}
