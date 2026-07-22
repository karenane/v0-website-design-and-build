'use client'

/**
 * Password gate for the Tarié case study.
 *
 * ── How it works ────────────────────────────────────────────────────────────
 * The visitor sees only the hero (rendered by the page, above this gate) plus a
 * lockdown card. Entering a valid code reveals the gated `children`.
 *
 * Validation is SERVER-SIDE. The typed code is POSTed to /api/access/validate,
 * which hashes it with the secret salt (never shipped to the browser), records
 * the use in the datastore, and sets an httpOnly session cookie. /api/access/
 * session re-checks the store on load + focus, so an admin Revoke or Extend
 * (from /admin/codes) flows through to the visitor automatically.
 *
 * • Standard codes → 5-hour window · Extended codes → 12-hour window.
 * • The single unlimited code (UNLIMITED_ACCESS_CODE env var) → never expires;
 *   its chip reads "Full clearance" with no countdown or debrief.
 * • Remaining time is shown as small, calm text — not a ticking countdown.
 * • When the window runs out the content fades and a re-entry card appears.
 *
 * NOTE: this is still a soft gate for *content secrecy* — the gated markup ships
 * in the JS bundle, so a determined visitor could read it without a code. What
 * changed: codes can't be reversed from source (salt is server-only), and usage
 * / revocation / expiry are now tracked server-side. To also keep the content
 * itself private it would need to be fetched from the server after validation.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  LockKeyhole,
  KeyRound,
  ArrowRight,
  AlertCircle,
  Loader2,
  Clock,
  Send,
  CheckCircle2,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type SessionResult = { ok: boolean; tier?: string; expiresAt?: number; reason?: string }
type ValidateReason = 'invalid' | 'revoked' | 'unavailable' | 'error'

async function fetchSession(): Promise<SessionResult> {
  try {
    const res = await fetch('/api/access/session', { cache: 'no-store' })
    return (await res.json()) as SessionResult
  } catch {
    return { ok: false }
  }
}

async function submitCode(
  code: string,
): Promise<{ ok: true; expiresAt: number; tier?: string } | { ok: false; reason: ValidateReason }> {
  try {
    const res = await fetch('/api/access/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    const data = (await res.json()) as {
      ok: boolean
      expiresAt?: number
      tier?: string
      reason?: string
    }
    if (data.ok && typeof data.expiresAt === 'number')
      return { ok: true, expiresAt: data.expiresAt, tier: data.tier }
    const reason = data.reason
    if (reason === 'revoked' || reason === 'unavailable' || reason === 'invalid') {
      return { ok: false, reason }
    }
    return { ok: false, reason: 'error' }
  } catch {
    return { ok: false, reason: 'error' }
  }
}

/** Ask the owner for more viewing time. Keyed server-side to the session cookie,
 *  so no identifying info is needed — the optional note just helps the owner. */
async function requestExtension(note: string): Promise<boolean> {
  try {
    const res = await fetch('/api/access/request-extension', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
    })
    const data = (await res.json()) as { ok?: boolean }
    return !!data?.ok
  } catch {
    return false
  }
}

/** First-time visitor with no code asks the owner for access. There's no session
 *  to key to, so name + email are collected and emailed to the owner, who replies
 *  with a code. `company` is a honeypot — always empty for real people. */
async function requestAccess(input: {
  name: string
  email: string
  note: string
  company: string
}): Promise<boolean> {
  try {
    const res = await fetch('/api/access/request-access', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })
    const data = (await res.json()) as { ok?: boolean }
    return !!data?.ok
  } catch {
    return false
  }
}

function formatRemaining(ms: number): string {
  const totalMin = Math.floor(ms / 60000)
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  if (h > 0) return `${h}h ${m}m`
  if (totalMin > 0) return `${m}m`
  return '<1m'
}

type Status = 'checking' | 'locked' | 'unlocked' | 'expired'

export function TarieAccessGate({ children }: { children: React.ReactNode }) {
  const isDev = process.env.NODE_ENV === 'development'
  const [status, setStatus] = useState<Status>(isDev ? 'unlocked' : 'checking')
  const [expiresAt, setExpiresAt] = useState<number | null>(
    isDev ? Date.now() + 365 * 24 * 60 * 60 * 1000 : null,
  )
  const [unlimited, setUnlimited] = useState(isDev)
  // True when the visitor has a prior (expired/revoked) session — i.e. their
  // cookie still identifies a code, so they can ask the owner for more time even
  // from the full lockdown card (e.g. after reloading the next day).
  const [recoverable, setRecoverable] = useState(false)
  // Plays the "Clearance granted" stamp once, on an interactive unlock (entering
  // a code or resuming) — never on the silent auto-unlock from a live cookie.
  const [showStamp, setShowStamp] = useState(false)
  const statusRef = useRef<Status>('checking')
  statusRef.current = status

  // Initial check — auto-unlock if the session cookie is still valid.
  useEffect(() => {
    if (isDev) return
    let cancelled = false
    fetchSession().then((s) => {
      if (cancelled) return
      if (s.ok && s.expiresAt) {
        setExpiresAt(s.expiresAt)
        setUnlimited(s.tier === 'unlimited')
        setStatus('unlocked')
      } else {
        setRecoverable(s.reason === 'expired' || s.reason === 'revoked')
        setStatus('locked')
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  // While unlocked (or showing the expired overlay), keep the window honest:
  // re-check on a calm interval, on tab focus, and precisely at expiry. This is
  // how Revoke / Extend reach the visitor — including an owner-granted extension
  // after an expired visitor asks for more time, which flips them back to unlocked.
  useEffect(() => {
    if ((status !== 'unlocked' && status !== 'expired') || !expiresAt) return

    const refresh = async () => {
      const s = await fetchSession()
      if (statusRef.current !== 'unlocked' && statusRef.current !== 'expired') return
      if (s.ok && s.expiresAt) {
        setExpiresAt(s.expiresAt)
        setUnlimited(s.tier === 'unlimited')
        setStatus('unlocked')
      } else {
        setStatus('expired')
      }
    }

    const interval = setInterval(refresh, 120_000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    // Skip the precise expiry timer for unlimited sessions — a ~100-year delay
    // overflows setTimeout's 32-bit window and would fire immediately.
    const expiryTimer = unlimited
      ? undefined
      : setTimeout(refresh, Math.max(0, expiresAt - Date.now()) + 500)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
      if (expiryTimer) clearTimeout(expiryTimer)
    }
  }, [status, expiresAt, unlimited])

  const handleUnlock = useCallback((expiry: number, tier?: string) => {
    setExpiresAt(expiry)
    setUnlimited(tier === 'unlimited')
    setStatus('unlocked')
    setShowStamp(true)
  }, [])

  if (status === 'checking') {
    return (
      <GateShell>
        <Loader2 className="size-6 animate-spin text-muted-foreground" aria-label="Verifying clearance" />
      </GateShell>
    )
  }

  if (status === 'locked') {
    return (
      <GateShell>
        <GateCard
          mode="locked"
          requestMode={recoverable ? 'extension' : 'access'}
          onUnlock={handleUnlock}
        />
      </GateShell>
    )
  }

  // 'unlocked' or 'expired' — gated content is mounted (and fades out on expiry).
  const expired = status === 'expired'
  return (
    <>
      <div
        className={cn(
          'transition-all duration-700',
          expired && 'pointer-events-none select-none opacity-20 blur-sm',
        )}
        inert={expired || undefined}
        aria-hidden={expired || undefined}
      >
        {status === 'unlocked' && expiresAt && (
          <div className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-end px-6 py-2 lg:px-10">
              <RoleChip expiresAt={expiresAt} unlimited={unlimited} />
            </div>
          </div>
        )}
        {children}
      </div>

      {/* End-of-session debrief — slides in when clearance is running low. Never
          for the unlimited code, which has no end to brief. */}
      {status === 'unlocked' && expiresAt && !unlimited && (
        <ClearanceEndingCard expiresAt={expiresAt} onExtended={setExpiresAt} />
      )}

      {/* Clearance-granted stamp — brief, plays on interactive unlock only. */}
      {showStamp && <ClearanceStamp onDone={() => setShowStamp(false)} />}

      {expired && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-background/70 p-4 backdrop-blur-sm">
          <GateCard mode="expired" requestMode="extension" onUnlock={handleUnlock} />
        </div>
      )}
    </>
  )
}

/* ── "Clearance granted" stamp — a quick official-stamp slam, then it fades and
 *    reveals the case study. Mounted only briefly (see globals.css animations). */
function ClearanceStamp({ onDone }: { onDone: () => void }) {
  // Safety net in case onAnimationEnd never fires (e.g. tab backgrounded).
  useEffect(() => {
    const t = setTimeout(onDone, 2400)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div
      className="clearance-overlay fixed inset-0 z-[80] flex items-center justify-center bg-background/85 backdrop-blur-sm"
      onAnimationEnd={(e) => {
        if (e.animationName === 'clearance-overlay') onDone()
      }}
      aria-hidden
    >
      <div className="clearance-stamp flex flex-col items-center gap-3 rounded-xl border-4 border-[var(--highlight)] px-8 py-7 text-[var(--highlight)] shadow-2xl">
        <ShieldCheck className="size-9" />
        <span className="font-mono text-2xl font-extrabold uppercase tracking-[0.18em]">
          Clearance granted
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--highlight)]/70">
          Acting Official · Delta State
        </span>
      </div>
    </div>
  )
}

/* ── Centered layout used for the checking + locked states ─────────────────── */
function GateShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex min-h-[70vh] w-full items-center justify-center bg-background px-6 py-16 transition-colors duration-300">
      {children}
    </section>
  )
}

/** Below this much remaining time, the end-of-session debrief appears. */
const DEBRIEF_THRESHOLD_MS = 5 * 60_000

/* ── Role chip in the sticky bar — frames the session as a temporary posting.
 *    Calm by design (refreshes every 30s, not every tick). */
function RoleChip({ expiresAt, unlimited }: { expiresAt: number; unlimited?: boolean }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (unlimited) return // no countdown to keep — nothing to tick
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [unlimited])

  const remaining = expiresAt - now
  if (!unlimited && remaining <= 0) return null
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs">
      <ShieldCheck className="size-3.5 text-[var(--highlight)]" />
      <span className="font-medium text-foreground">Acting Official</span>
      <span className="text-muted-foreground/60">· Delta State ·</span>
      <span className="text-muted-foreground/80">
        {unlimited ? 'Full clearance' : `${formatRemaining(remaining)} left`}
      </span>
    </span>
  )
}

/* ── End-of-session debrief — slides in when clearance drops below the
 *    threshold. Offers the same "request more time" flow; an owner-granted
 *    extension auto-resumes the session (the parent re-polls expiry). */
function ClearanceEndingCard({
  expiresAt,
  onExtended,
}: {
  expiresAt: number
  onExtended: (expiry: number) => void
}) {
  const [now, setNow] = useState(() => Date.now())
  const [dismissed, setDismissed] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 15_000)
    return () => clearInterval(id)
  }, [])

  // After a request is sent, watch for the owner's extension so the card clears
  // itself and the session continues, no reload.
  useEffect(() => {
    if (phase !== 'sent') return
    let cancelled = false
    const check = async () => {
      const s = await fetchSession()
      if (!cancelled && s.ok && s.expiresAt && s.expiresAt > expiresAt) onExtended(s.expiresAt)
    }
    const interval = setInterval(check, 30_000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') check()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [phase, expiresAt, onExtended])

  const remaining = expiresAt - now
  // Hide with plenty of time left, once fully expired (the overlay takes over),
  // or after the visitor dismisses it.
  if (remaining > DEBRIEF_THRESHOLD_MS || remaining <= 0 || dismissed) return null

  async function ask() {
    if (phase === 'sending') return
    setPhase('sending')
    const ok = await requestExtension('Asked for more time from the in-room debrief.')
    setPhase(ok ? 'sent' : 'error')
  }

  return (
    <div className="hero-rise fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-neutral-200/80 bg-white/90 p-5 shadow-xl backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#1F1813]/90">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--highlight)]">
        Clearance ending
      </p>
      {phase === 'sent' ? (
        <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--highlight)]" />
          <span>
            <span className="font-medium text-foreground">Request sent.</span> If I extend it, your
            clearance resumes right here, no reload needed.
          </span>
        </p>
      ) : (
        <>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            Your time in the control room ends in{' '}
            <span className="font-medium text-foreground">{formatRemaining(remaining)}</span>. Request
            more time to stay in the briefing, or wrap up here.
          </p>
          {phase === 'error' && (
            <p className="mt-2 flex items-start gap-2 text-sm text-destructive">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>Couldn’t send that request. Please try again.</span>
            </p>
          )}
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={ask}
              disabled={phase === 'sending'}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--highlight)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {phase === 'sending' ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Clock className="size-4" />
                  Request more time
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Keep reading
            </button>
          </div>
        </>
      )}
    </div>
  )
}

type RequestPhase = 'idle' | 'form' | 'sending' | 'sent' | 'error' | 'invalid'

/**
 * What the bottom "request" section does:
 *   • 'extension' — visitor has a code (expired/revoked session). Keyed to the
 *     cookie server-side; granting Extend resumes them automatically.
 *   • 'access'    — first-time visitor with no code. Collects name + email and
 *     emails the owner, who replies with a code.
 */
type RequestMode = 'extension' | 'access'

/* ── The lockdown / expired card with the code form ────────────────────────── */
function GateCard({
  mode,
  requestMode,
  onUnlock,
}: {
  mode: 'locked' | 'expired'
  requestMode: RequestMode
  onUnlock: (expiry: number, tier?: string) => void
}) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<'' | ValidateReason>('')
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const [reqPhase, setReqPhase] = useState<RequestPhase>('idle')
  const [note, setNote] = useState('')
  // Access-request fields (first-time visitors only).
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('') // honeypot — stays empty for humans

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Once an EXTENSION request is sent, watch for the owner's approval so the page
  // resumes on its own — covers the locked card (which the parent doesn't poll)
  // and is a harmless extra check under the expired overlay. Access requests have
  // no session to resume (the owner replies with a code out of band), so skip.
  useEffect(() => {
    if (reqPhase !== 'sent' || requestMode !== 'extension') return
    let cancelled = false
    const check = async () => {
      const s = await fetchSession()
      if (!cancelled && s.ok && s.expiresAt) onUnlock(s.expiresAt, s.tier)
    }
    const interval = setInterval(check, 60_000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') check()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [reqPhase, requestMode, onUnlock])

  async function sendRequest() {
    if (reqPhase === 'sending') return
    if (requestMode === 'access') {
      if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
        setReqPhase('invalid')
        return
      }
    }
    setReqPhase('sending')
    const ok =
      requestMode === 'access'
        ? await requestAccess({ name: name.trim(), email: email.trim(), note, company })
        : await requestExtension(note)
    setReqPhase(ok ? 'sent' : 'error')
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    const result = await submitCode(code)
    if (result.ok) {
      onUnlock(result.expiresAt, result.tier) // unmounts this card
      return
    }
    setError(result.reason)
    setBusy(false)
    inputRef.current?.select()
  }

  const expired = mode === 'expired'
  // A returning visitor whose window lapsed — their cookie still names a code, so
  // the locked card greets them back and offers "more time" rather than a fresh
  // request. (`expired` is the in-session overlay; this is the on-reload card.)
  const returning = mode === 'locked' && requestMode === 'extension'
  // Once the request panel is open, collapse the code-entry half so the visitor
  // can focus on the one task in front of them.
  const inRequestFlow = reqPhase !== 'idle'
  const showCtas = error === 'invalid' || error === 'revoked'

  return (
    <div className="w-full max-w-md rounded-2xl border border-neutral-200/80 bg-white/80 p-8 shadow-xl backdrop-blur-xl sm:p-10 dark:border-zinc-800/80 dark:bg-[#1F1813]/85">
      <div className="flex size-12 items-center justify-center rounded-full bg-[var(--highlight)]/10 text-[var(--highlight)] ring-1 ring-[var(--highlight)]/25">
        <LockKeyhole className="size-5" />
      </div>

      <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--highlight)]">
        {expired || returning ? 'Clearance expired' : 'Restricted · Governance intelligence'}
      </p>
      <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground">
        {expired
          ? 'Your clearance has expired'
          : returning
            ? 'Step into the control room again'
            : 'Step into the control room'}
      </h2>
      {!inRequestFlow && (
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          {expired
            ? 'Your time in the control room is up. Enter a valid access code to head back in. An extended code grants a longer session.'
            : returning
              ? 'Welcome back. Your last session in the control room has ended. Enter a fresh access code to take your seat again, or ask me for a little more time.'
              : 'For the next few minutes, you’re a government official. Past this point is the live intelligence they work with every day: citizen reports, alerts, accountability dashboards. Enter your access code to take your seat.'}
        </p>
      )}

      <form onSubmit={onSubmit} className={cn('mt-6', inRequestFlow && 'hidden')}>
        <label htmlFor="tarie-access-code" className="sr-only">
          Access code
        </label>
        <input
          id="tarie-access-code"
          ref={inputRef}
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            if (error) setError('')
          }}
          placeholder="XXXX-XXXX-XXXX"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={24}
          aria-invalid={error === 'invalid' || error === 'revoked'}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-center font-mono text-base uppercase tracking-[0.25em] text-foreground outline-none transition-colors placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground/60 focus-visible:border-[var(--highlight)] focus-visible:ring-2 focus-visible:ring-[var(--highlight)]/30"
        />

        <button
          type="submit"
          disabled={busy}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--highlight)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Checking…
            </>
          ) : (
            <>
              <KeyRound className="size-4" />
              {expired
                ? 'Resume clearance'
                : returning
                  ? 'Re-enter the control room'
                  : 'Enter the control room'}
            </>
          )}
        </button>
      </form>

      {!inRequestFlow && showCtas && (
        <div className="mt-5">
          <p className="flex items-start gap-2 text-sm text-destructive">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>
              {error === 'revoked'
                ? 'This access code has been revoked. If you still need access, please get in touch.'
                : 'That code didn’t clear. Double-check it and try again, or explore my ventures instead.'}
            </span>
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/ventures"
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore Ventures
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="https://www.tarie.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Visit tarie.org
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      )}

      {!inRequestFlow && (error === 'unavailable' || error === 'error') && (
        <p className="mt-5 flex items-start gap-2 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>
            {error === 'unavailable'
              ? 'Access is temporarily unavailable. Please try again in a few minutes.'
              : 'Something went wrong checking that code. Please try again.'}
          </span>
        </p>
      )}

      <div className={cn('mt-6', !inRequestFlow && 'border-t border-border/60 pt-5')}>
        {reqPhase === 'sent' ? (
          <div className="flex items-start gap-2 text-sm">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--highlight)]" />
            <span className="text-muted-foreground">
              <span className="font-medium text-foreground">Request sent.</span>{' '}
              {requestMode === 'access'
                ? 'Request received. If you check out, I’ll issue a clearance code to your inbox. You can close this tab.'
                : 'I’ll review it shortly. Keep this tab open and your access resumes automatically once it’s approved.'}
            </span>
          </div>
        ) : reqPhase === 'idle' ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {requestMode === 'access'
                ? 'No clearance yet?'
                : error === 'revoked'
                  ? 'Need access back?'
                  : 'Your code expired?'}
            </p>
            <button
              type="button"
              onClick={() => setReqPhase('form')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--highlight)]/40 px-5 py-2.5 text-sm font-medium text-[var(--highlight)] transition-colors hover:bg-[var(--highlight)]/10"
            >
              {requestMode === 'access' ? (
                <>
                  <Mail className="size-4" />
                  Request clearance
                </>
              ) : (
                <>
                  <Clock className="size-4" />
                  Request more time
                </>
              )}
            </button>
          </div>
        ) : (
          <div>
            <p className="text-sm font-medium text-foreground">
              {requestMode === 'access' ? 'Request clearance' : 'Request more time'}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {requestMode === 'access'
                ? 'Tell me who you are and I’ll issue you a temporary pass.'
                : 'Add a note so I know who’s asking (optional).'}
            </p>

            {requestMode === 'access' && (
              <div className="mt-3 flex flex-col gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (reqPhase === 'invalid') setReqPhase('form')
                  }}
                  autoFocus
                  maxLength={120}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-[var(--highlight)] focus-visible:ring-2 focus-visible:ring-[var(--highlight)]/30"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (reqPhase === 'invalid') setReqPhase('form')
                  }}
                  maxLength={200}
                  placeholder="you@email.com"
                  aria-label="Your email"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-[var(--highlight)] focus-visible:ring-2 focus-visible:ring-[var(--highlight)]/30"
                />
                <p className="text-xs leading-relaxed text-muted-foreground/80">
                  I only use this to send your clearance code, nothing else.
                </p>
                {/* Honeypot — hidden from people, bots fill it in */}
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
              </div>
            )}

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              maxLength={requestMode === 'access' ? 600 : 200}
              autoFocus={requestMode !== 'access'}
              placeholder={
                requestMode === 'access'
                  ? 'Anything I should know? (optional)'
                  : 'e.g. It’s Ada — could I get a little longer with this?'
              }
              className="mt-2 w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-[var(--highlight)] focus-visible:ring-2 focus-visible:ring-[var(--highlight)]/30"
            />

            {reqPhase === 'invalid' && (
              <p className="mt-2 flex items-start gap-2 text-sm text-destructive">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>Please add your name and a valid email.</span>
              </p>
            )}
            {reqPhase === 'error' && (
              <p className="mt-2 flex items-start gap-2 text-sm text-destructive">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>Couldn’t send that request. Please try again.</span>
              </p>
            )}

            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={sendRequest}
                disabled={reqPhase === 'sending'}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--highlight)] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {reqPhase === 'sending' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    Send request
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setReqPhase('idle')
                  setNote('')
                  setName('')
                  setEmail('')
                  setCompany('')
                }}
                disabled={reqPhase === 'sending'}
                className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-60"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
