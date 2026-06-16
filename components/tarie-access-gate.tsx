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
): Promise<{ ok: true; expiresAt: number } | { ok: false; reason: ValidateReason }> {
  try {
    const res = await fetch('/api/access/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    const data = (await res.json()) as { ok: boolean; expiresAt?: number; reason?: string }
    if (data.ok && typeof data.expiresAt === 'number') return { ok: true, expiresAt: data.expiresAt }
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
  const [status, setStatus] = useState<Status>('checking')
  const [expiresAt, setExpiresAt] = useState<number | null>(null)
  // True when the visitor has a prior (expired/revoked) session — i.e. their
  // cookie still identifies a code, so they can ask the owner for more time even
  // from the full lockdown card (e.g. after reloading the next day).
  const [recoverable, setRecoverable] = useState(false)
  const statusRef = useRef<Status>('checking')
  statusRef.current = status

  // Initial check — auto-unlock if the session cookie is still valid.
  useEffect(() => {
    let cancelled = false
    fetchSession().then((s) => {
      if (cancelled) return
      if (s.ok && s.expiresAt) {
        setExpiresAt(s.expiresAt)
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
    const expiryTimer = setTimeout(refresh, Math.max(0, expiresAt - Date.now()) + 500)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
      clearTimeout(expiryTimer)
    }
  }, [status, expiresAt])

  const handleUnlock = useCallback((expiry: number) => {
    setExpiresAt(expiry)
    setStatus('unlocked')
  }, [])

  if (status === 'checking') {
    return (
      <GateShell>
        <Loader2 className="size-6 animate-spin text-muted-foreground" aria-label="Checking access" />
      </GateShell>
    )
  }

  if (status === 'locked') {
    return (
      <GateShell>
        <GateCard mode="locked" canRequest={recoverable} onUnlock={handleUnlock} />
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
              <AccessTimeNote expiresAt={expiresAt} />
            </div>
          </div>
        )}
        {children}
      </div>

      {expired && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-background/70 p-4 backdrop-blur-sm">
          <GateCard mode="expired" canRequest onUnlock={handleUnlock} />
        </div>
      )}
    </>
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

/* ── Subtle remaining-time text (calm — refreshes every 30s, not every tick) ── */
function AccessTimeNote({ expiresAt }: { expiresAt: number }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  const remaining = expiresAt - now
  if (remaining <= 0) return null
  return (
    <span className="text-xs text-muted-foreground/80">
      Access valid for {formatRemaining(remaining)}
    </span>
  )
}

type RequestPhase = 'idle' | 'form' | 'sending' | 'sent' | 'error'

/* ── The lockdown / expired card with the code form ────────────────────────── */
function GateCard({
  mode,
  canRequest = false,
  onUnlock,
}: {
  mode: 'locked' | 'expired'
  /** Show the "request more time" affordance (visitor has a recoverable session). */
  canRequest?: boolean
  onUnlock: (expiry: number) => void
}) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<'' | ValidateReason>('')
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const [reqPhase, setReqPhase] = useState<RequestPhase>('idle')
  const [note, setNote] = useState('')

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Once a request is sent, watch for the owner's approval so the page resumes on
  // its own — covers the locked card (which the parent doesn't poll) and is a
  // harmless extra check under the expired overlay.
  useEffect(() => {
    if (reqPhase !== 'sent') return
    let cancelled = false
    const check = async () => {
      const s = await fetchSession()
      if (!cancelled && s.ok && s.expiresAt) onUnlock(s.expiresAt)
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
  }, [reqPhase, onUnlock])

  async function sendRequest() {
    if (reqPhase === 'sending') return
    setReqPhase('sending')
    const ok = await requestExtension(note)
    setReqPhase(ok ? 'sent' : 'error')
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    const result = await submitCode(code)
    if (result.ok) {
      onUnlock(result.expiresAt) // unmounts this card
      return
    }
    setError(result.reason)
    setBusy(false)
    inputRef.current?.select()
  }

  const expired = mode === 'expired'
  const showCtas = error === 'invalid' || error === 'revoked'

  return (
    <div className="w-full max-w-md rounded-2xl border border-neutral-200/80 bg-white/80 p-8 shadow-xl backdrop-blur-xl sm:p-10 dark:border-zinc-800/80 dark:bg-[#1F1813]/85">
      <div className="flex size-12 items-center justify-center rounded-full bg-[var(--highlight)]/10 text-[var(--highlight)] ring-1 ring-[var(--highlight)]/25">
        <LockKeyhole className="size-5" />
      </div>

      <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--highlight)]">
        {expired ? 'Session expired' : 'Protected case study'}
      </p>
      <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground">
        {expired ? 'Your access has expired' : 'This case study is private'}
      </h2>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
        {expired
          ? 'Enter a valid access code to continue. An extended code grants a longer session.'
          : 'The full Tarié case study is shared by invitation. Enter your access code to unlock it.'}
      </p>

      <form onSubmit={onSubmit} className="mt-6">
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
              {expired ? 'Resume access' : 'Unlock case study'}
            </>
          )}
        </button>
      </form>

      {showCtas && (
        <div className="mt-5">
          <p className="flex items-start gap-2 text-sm text-destructive">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>
              {error === 'revoked'
                ? 'This access code has been revoked. If you still need access, please get in touch.'
                : 'That code isn’t valid or has expired. Double-check it and try again, or explore my ventures instead.'}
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

      {(error === 'unavailable' || error === 'error') && (
        <p className="mt-5 flex items-start gap-2 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>
            {error === 'unavailable'
              ? 'Access is temporarily unavailable. Please try again in a few minutes.'
              : 'Something went wrong checking that code. Please try again.'}
          </span>
        </p>
      )}

      {canRequest && (
        <div className="mt-6 border-t border-border/60 pt-5">
          {reqPhase === 'sent' ? (
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--highlight)]" />
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">Request sent.</span> I’ll review it
                shortly. Keep this tab open and your access resumes automatically once it’s approved.
              </span>
            </div>
          ) : reqPhase === 'idle' ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                {error === 'revoked' ? 'Need access back?' : 'Don’t have a code to hand?'}
              </p>
              <button
                type="button"
                onClick={() => setReqPhase('form')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--highlight)]/40 px-5 py-2.5 text-sm font-medium text-[var(--highlight)] transition-colors hover:bg-[var(--highlight)]/10"
              >
                <Clock className="size-4" />
                Request more time
              </button>
            </div>
          ) : (
            <div>
              <label htmlFor="tarie-ext-note" className="text-sm font-medium text-foreground">
                Request more time
              </label>
              <p className="mt-1 text-xs text-muted-foreground">
                Add a note so I know who’s asking (optional).
              </p>
              <textarea
                id="tarie-ext-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                maxLength={200}
                autoFocus
                placeholder="e.g. It’s Ada — could I get a little longer with this?"
                className="mt-2 w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-[var(--highlight)] focus-visible:ring-2 focus-visible:ring-[var(--highlight)]/30"
              />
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
      )}

      {!expired && !error && !canRequest && (
        <p className="mt-5 text-xs text-muted-foreground">
          Codes are time-limited and unlock the case study for a set window.
        </p>
      )}
    </div>
  )
}
