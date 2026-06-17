/**
 * Best-effort email notifications for the Tarié access gate.
 *
 * Reuses FormSubmit — the same relay the contact form uses — so there are no new
 * credentials to manage. The owner inbox lives only in server code (this file is
 * imported solely by route handlers), so it never ships to the browser.
 *
 * FORMSUBMIT ACTIVATION (one-time, important): FormSubmit ties a form's activation
 * to BOTH the destination inbox AND the domain it's submitted from (the Origin /
 * Referer headers). A relay from localhost and one from the production domain count
 * as two SEPARATE forms, each needing its own one-time "Activate Form" click — which
 * is exactly why this worked locally but failed on www.karenane.xyz. To make a single
 * click cover every environment, we always present the canonical production origin
 * (SITE_ORIGIN) to FormSubmit instead of the request's real origin. So: submit one
 * request, click the activation link FormSubmit emails the owner, and it works from
 * everywhere (local, preview, prod) from then on — and survives future domain swaps.
 *
 * Server-only. Never import from a client component.
 */

// Canonical production origin presented to FormSubmit (NOT the request's real origin —
// see the activation note above). Override with SITE_ORIGIN if the domain ever changes.
export const SITE_ORIGIN = (process.env.SITE_ORIGIN ?? 'https://www.karenane.xyz').replace(
  /\/+$/,
  '',
)

// Where access-gate alerts go. Override per environment with ACCESS_NOTIFY_INBOX.
// Trimmed: a stray space/newline pasted into the env var would make FormSubmit treat
// it as a different (unactivated) inbox and silently fail.
const NOTIFY_INBOX = (process.env.ACCESS_NOTIFY_INBOX ?? 'naanaywrites@gmail.com').trim()

// Fallback inbox, tried only if the primary relay fails (a failed relay sends nothing,
// so there's never a duplicate). Both inboxes need their one-time activation clicked.
const FALLBACK_INBOX = (process.env.CONTACT_INBOX ?? 'karenane.ebi@gmail.com').trim()

/** POST one notification to a single FormSubmit inbox. Returns whether it was accepted. */
async function relayTo(
  inbox: string,
  opts: { subject: string; fields: Record<string, string>; replyTo?: string },
): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${inbox}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: SITE_ORIGIN,
        Referer: `${SITE_ORIGIN}/work/tarie`,
      },
      body: JSON.stringify({
        ...opts.fields,
        _subject: opts.subject,
        ...(opts.replyTo ? { _replyto: opts.replyTo } : {}),
        _template: 'table',
        _captcha: 'false',
      }),
    })

    const result = (await res.json().catch(() => null)) as {
      success?: string | boolean
      message?: string
    } | null

    const ok = res.ok && !!result && String(result.success) !== 'false'
    if (!ok) {
      console.error(
        `[access notify] relay to ${inbox} failed:`,
        res.status,
        result?.message ?? '(no message)',
      )
    }
    return ok
  } catch (e) {
    console.error(`[access notify] relay to ${inbox} error:`, (e as Error).message)
    return false
  }
}

/**
 * Send one notification email via FormSubmit, with inbox fallback. Returns whether it
 * was accepted by either inbox. Callers decide whether delivery is load-bearing
 * (new-access requests, where email is the only channel) or a side-channel (extension
 * requests, already recorded in the store + dashboard).
 */
export async function sendAccessNotification(opts: {
  subject: string
  fields: Record<string, string>
  replyTo?: string
}): Promise<boolean> {
  // Try the dedicated inbox first, then the contact inbox (deduped if they're equal).
  const inboxes = [NOTIFY_INBOX, FALLBACK_INBOX].filter(
    (inbox, i, all) => inbox && all.indexOf(inbox) === i,
  )
  for (const inbox of inboxes) {
    if (await relayTo(inbox, opts)) return true
  }
  console.error('[access notify] all relays failed; alert not delivered')
  return false
}
