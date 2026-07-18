'use client'

/**
 * Admin dashboard for the Tarié access codes — /admin/codes.
 *
 * Not linked anywhere public. The code list is served only by /api/admin/codes,
 * which requires the admin session cookie set by /api/admin/session after an
 * ADMIN_PASSWORD check. The password is never stored client-side; only an
 * httpOnly signed cookie is.
 */

import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  ShieldCheck,
  LogOut,
  RefreshCw,
  Ban,
  RotateCcw,
  Plus,
  Loader2,
  AlertCircle,
  TriangleAlert,
  Database,
  BellRing,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type CodeStatus = 'active' | 'expired' | 'unused' | 'revoked'

interface CodeRow {
  id: string
  hash: string
  label: string
  tier: 'standard' | 'extended' | 'unlimited'
  validityHours: number
  status: CodeStatus
  firstUsedAt: number | null
  lastUsedAt: number | null
  useCount: number
  expiresAt: number | null
  extensionRequestedAt: number | null
  extensionNote: string | null
}

interface CodesResponse {
  ok: boolean
  backend: 'redis' | 'memory'
  labelsResolved: boolean
  stats: {
    total: number
    used: number
    active: number
    unused: number
    revoked: number
    requests: number
  }
  codes: CodeRow[]
}

type Phase = 'loading' | 'login' | 'ready'

export function AdminDashboard() {
  const [phase, setPhase] = useState<Phase>('loading')
  const [configured, setConfigured] = useState(true)
  const [data, setData] = useState<CodesResponse | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [refreshing, setRefreshing] = useState(false)
  const [pending, setPending] = useState<string | null>(null)

  const loadCodes = useCallback(async (): Promise<boolean> => {
    const res = await fetch('/api/admin/codes', { cache: 'no-store' })
    if (res.status === 401) return false
    const json = (await res.json()) as CodesResponse
    setData(json)
    return true
  }, [])

  // Initial: are we already signed in?
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' })
        const json = (await res.json()) as { authed: boolean; configured: boolean }
        if (cancelled) return
        setConfigured(json.configured)
        if (json.authed && (await loadCodes())) {
          setPhase('ready')
        } else {
          setPhase('login')
        }
      } catch {
        if (!cancelled) setPhase('login')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [loadCodes])

  // Live "time left" ticking (admin view — a real countdown is useful here).
  useEffect(() => {
    if (phase !== 'ready') return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [phase])

  const refresh = useCallback(async () => {
    setRefreshing(true)
    await loadCodes()
    setRefreshing(false)
  }, [loadCodes])

  const act = useCallback(
    async (
      hash: string,
      action: 'revoke' | 'restore' | 'extend' | 'dismiss-request',
      hours?: 5 | 12,
    ) => {
      setPending(hash + action + (hours ?? ''))
      try {
        await fetch('/api/admin/codes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ hash, action, hours }),
        })
        await loadCodes()
      } finally {
        setPending(null)
      }
    },
    [loadCodes],
  )

  const signOut = useCallback(async () => {
    await fetch('/api/admin/session', { method: 'DELETE' })
    setData(null)
    setPhase('login')
  }, [])

  if (phase === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (phase === 'login') {
    return (
      <LoginCard
        configured={configured}
        onSuccess={async () => {
          await loadCodes()
          setPhase('ready')
        }}
      />
    )
  }

  if (!data) return null

  // Float rows with a pending request to the top (newest first); the rest keep
  // their natural standard-then-extended order (Array.sort is stable).
  const rows = [...data.codes].sort((a, b) => {
    const ar = a.extensionRequestedAt ?? 0
    const br = b.extensionRequestedAt ?? 0
    if (ar && br) return br - ar
    if (ar) return -1
    if (br) return 1
    return 0
  })

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--highlight)]">
            Admin
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight">
            Tarié access codes
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <BackendBadge backend={data.backend} />
          <button
            onClick={refresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-secondary disabled:opacity-60"
          >
            <RefreshCw className={cn('size-3.5', refreshing && 'animate-spin')} />
            Refresh
          </button>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            <LogOut className="size-3.5" />
            Sign out
          </button>
        </div>
      </div>

      {/* Pending extension requests */}
      {data.stats.requests > 0 && (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-300">
          <BellRing className="mt-0.5 size-4 shrink-0" />
          <span>
            <strong>{data.stats.requests}</strong>{' '}
            {data.stats.requests === 1 ? 'visitor is' : 'visitors are'} waiting for more time
            (highlighted below). <strong>Extend</strong> grants access and resumes their view
            automatically; <strong>Dismiss</strong> clears the request without granting.
          </span>
        </div>
      )}

      {/* In-memory warning */}
      {data.backend === 'memory' && (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-400">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          <span>
            Using an <strong>ephemeral in-memory store</strong>. Changes reset when the server
            restarts and aren't shared across serverless instances. Set{' '}
            <code className="rounded bg-black/10 px-1 py-0.5 font-mono text-xs dark:bg-white/10">
              karenane_REDIS_URL
            </code>{' '}
            (a Redis connection string) for durable, live tracking.
          </span>
        </div>
      )}

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Total" value={data.stats.total} />
        <Stat label="Active" value={data.stats.active} tone="active" />
        <Stat label="Used" value={data.stats.used} />
        <Stat label="Unused" value={data.stats.unused} tone="unused" />
        <Stat label="Revoked" value={data.stats.revoked} tone="revoked" />
        <Stat label="Requests" value={data.stats.requests} tone="request" />
      </div>

      {!data.labelsResolved && (
        <p className="mt-4 text-xs text-muted-foreground">
          Codes are shown by hash prefix. The raw codes aren't stored on the server. Run the
          dashboard locally (with <code className="font-mono">access-codes.private.json</code> present)
          to see masked codes.
        </p>
      )}

      {/* Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-4 py-3 font-medium">Code</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Last used</th>
              <th className="px-4 py-3 font-medium">Time left</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr
                key={c.hash}
                className={cn(
                  'border-b border-border/60 last:border-0',
                  c.extensionRequestedAt && 'bg-amber-500/5',
                )}
              >
                <td className="whitespace-nowrap px-4 py-3 font-mono text-[0.8rem]">{c.label}</td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {c.tier === 'unlimited' ? 'Unlimited' : `${c.validityHours}-hour`}
                </td>
                <td className="px-4 py-3 align-top">
                  <StatusBadge status={c.status} />
                  {c.extensionRequestedAt && (
                    <div className="mt-1.5 max-w-[18rem] space-y-0.5">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400">
                        <BellRing className="size-3 shrink-0" />
                        Asked for more time · {fmtAgo(c.extensionRequestedAt, now)}
                      </span>
                      {c.extensionNote && (
                        <p className="whitespace-normal text-xs italic text-muted-foreground">
                          "{c.extensionNote}"
                        </p>
                      )}
                    </div>
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-3 align-top text-muted-foreground">
                  {fmtDate(c.lastUsedAt)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 align-top tabular-nums text-muted-foreground">
                  {fmtTimeLeft(c, now)}
                </td>
                <td className="px-4 py-3 align-top">
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {c.status === 'revoked' ? (
                      <RowButton
                        onClick={() => act(c.hash, 'restore')}
                        busy={pending === c.hash + 'restore'}
                        icon={<RotateCcw className="size-3.5" />}
                        label="Restore"
                      />
                    ) : (
                      <RowButton
                        onClick={() => act(c.hash, 'revoke')}
                        busy={pending === c.hash + 'revoke'}
                        icon={<Ban className="size-3.5" />}
                        label="Revoke"
                        danger
                      />
                    )}
                    {/* Extending is meaningless for the never-expiring unlimited code. */}
                    {c.tier !== 'unlimited' && (
                      <>
                        <RowButton
                          onClick={() => act(c.hash, 'extend', 5)}
                          busy={pending === c.hash + 'extend5'}
                          icon={<Plus className="size-3.5" />}
                          label="5h"
                        />
                        <RowButton
                          onClick={() => act(c.hash, 'extend', 12)}
                          busy={pending === c.hash + 'extend12'}
                          icon={<Plus className="size-3.5" />}
                          label="12h"
                        />
                      </>
                    )}
                    {c.extensionRequestedAt && (
                      <RowButton
                        onClick={() => act(c.hash, 'dismiss-request')}
                        busy={pending === c.hash + 'dismiss-request'}
                        icon={<X className="size-3.5" />}
                        label="Dismiss"
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ── Login ───────────────────────────────────────────────────────────────── */
function LoginCard({
  configured,
  onSuccess,
}: {
  configured: boolean
  onSuccess: () => void | Promise<void>
}) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState<'' | 'invalid' | 'not-configured' | 'rate-limited' | 'error'>(
    configured ? '' : 'not-configured',
  )
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        await onSuccess()
        return
      }
      const json = (await res.json().catch(() => ({}))) as { reason?: string }
      setError(
        json.reason === 'not-configured'
          ? 'not-configured'
          : json.reason === 'rate-limited'
            ? 'rate-limited'
            : 'invalid',
      )
    } catch {
      setError('error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-8 shadow-xl">
        <div className="flex size-12 items-center justify-center rounded-full bg-[var(--highlight)]/10 text-[var(--highlight)] ring-1 ring-[var(--highlight)]/25">
          <ShieldCheck className="size-5" />
        </div>
        <h1 className="mt-6 font-heading text-xl font-bold tracking-tight">Admin access</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter the admin password to manage Tarié access codes.
        </p>

        <form onSubmit={onSubmit} className="mt-6">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (error && error !== 'not-configured') setError('')
            }}
            placeholder="Admin password"
            autoComplete="current-password"
            autoFocus
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus-visible:border-[var(--highlight)] focus-visible:ring-2 focus-visible:ring-[var(--highlight)]/30"
          />
          <button
            type="submit"
            disabled={busy}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--highlight)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck className="size-4" />}
            Sign in
          </button>
        </form>

        {error && (
          <p className="mt-4 flex items-start gap-2 text-sm text-destructive">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>
              {error === 'not-configured'
                ? 'ADMIN_PASSWORD is not set on the server. Add it to .env.local (and Vercel) and restart.'
                : error === 'rate-limited'
                  ? 'Too many attempts. Wait a few minutes and try again.'
                  : error === 'error'
                    ? 'Something went wrong. Please try again.'
                    : 'Incorrect password.'}
            </span>
          </p>
        )}
      </div>
    </div>
  )
}

/* ── Small pieces ──────────────────────────────────────────────────────── */
function Stat({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone?: 'active' | 'unused' | 'revoked' | 'request'
}) {
  const toneClass =
    tone === 'active'
      ? 'text-emerald-600 dark:text-emerald-400'
      : tone === 'revoked'
        ? 'text-destructive'
        : tone === 'unused'
          ? 'text-sky-600 dark:text-sky-400'
          : tone === 'request' && value > 0
            ? 'text-amber-600 dark:text-amber-400'
            : 'text-foreground'
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn('mt-1 text-2xl font-bold tabular-nums', toneClass)}>{value}</p>
    </div>
  )
}

function StatusBadge({ status }: { status: CodeStatus }) {
  const map: Record<CodeStatus, { dot: string; text: string; label: string }> = {
    active: { dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400', label: 'Active' },
    expired: { dot: 'bg-zinc-400', text: 'text-muted-foreground', label: 'Expired' },
    unused: { dot: 'bg-sky-500', text: 'text-sky-700 dark:text-sky-400', label: 'Unused' },
    revoked: { dot: 'bg-red-500', text: 'text-destructive', label: 'Revoked' },
  }
  const s = map[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium', s.text)}>
      <span className={cn('size-1.5 rounded-full', s.dot)} />
      {s.label}
    </span>
  )
}

function BackendBadge({ backend }: { backend: 'redis' | 'memory' }) {
  const redis = backend === 'redis'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium',
        redis
          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
          : 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
      )}
    >
      <Database className="size-3.5" />
      {redis ? 'Redis' : 'In-memory'}
    </span>
  )
}

function RowButton({
  onClick,
  busy,
  icon,
  label,
  danger,
}: {
  onClick: () => void
  busy: boolean
  icon: ReactNode
  label: string
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={busy}
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors disabled:opacity-50',
        danger
          ? 'border-destructive/30 text-destructive hover:bg-destructive/10'
          : 'border-border text-foreground hover:bg-secondary',
      )}
    >
      {busy ? <Loader2 className="size-3.5 animate-spin" /> : icon}
      {label}
    </button>
  )
}

/* ���─ Formatters ─────────────────────────────────────────────────────────── */
function fmtAgo(ts: number, now: number): string {
  const ms = Math.max(0, now - ts)
  const min = Math.floor(ms / 60000)
  if (min < 1) return 'just now'
  if (min < 60) return `${min}m ago`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

function fmtDate(ts: number | null): string {
  if (!ts) return 'never'
  return new Date(ts).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function fmtTimeLeft(c: CodeRow, now: number): string {
  if (c.status === 'revoked') return '—'
  if (c.tier === 'unlimited') return c.expiresAt ? 'Unlimited' : '—'
  if (!c.expiresAt) return '—'
  const ms = c.expiresAt - now
  if (ms <= 0) return 'expired'
  const totalMin = Math.floor(ms / 60000)
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  if (h > 0) return `${h}h ${m}m`
  if (totalMin > 0) return `${m}m`
  return '<1m'
}
