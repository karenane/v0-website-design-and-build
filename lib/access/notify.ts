/**
 * Best-effort email notifications for the Tarié access gate.
 *
 * Reuses FormSubmit — the same relay the contact form uses — so there are no new
 * credentials to manage. The owner inbox lives only in server code (this file is
 * imported solely by route handlers), so it never ships to the browser.
 *
 * ONE-TIME SETUP: FormSubmit activates per inbox. The very first notification to
 * a new address triggers a confirmation email to that inbox; until the owner
 * clicks the activation link, deliveries are held (the AJAX endpoint answers 403).
 * To stay resilient before that one-time click, delivery falls back to the contact
 * form's already-activated inbox, so an alert always reaches the owner.
 *
 * Server-only. Never import from a client component.
 */

// Where access-gate alerts go. Distinct from the contact form's inbox; override
// per environment with ACCESS_NOTIFY_INBOX if needed.
const NOTIFY_INBOX = process.env.ACCESS_NOTIFY_INBOX ?? 'naanaywrites@gmail.com'

// FormSubmit activates per inbox: the very first delivery to a new address is held
// (and the AJAX endpoint answers 403) until the owner clicks a one-time activation
// link. The contact form's inbox is already activated, so we fall back to it when
// the primary relay fails — an alert always lands somewhere the owner reads, even
// before ACCESS_NOTIFY_INBOX has been activated.
const FALLBACK_INBOX = process.env.CONTACT_INBOX ?? 'karenane.ebi@gmail.com'

/** The visitor's origin, used so FormSubmit accepts the request (it requires an
 *  Origin/Referer and activates per domain). Falls back to the Host header. */
export function originFrom(request: Request): string {
  return (
    request.headers.get('origin') ??
    `https://${request.headers.get('host') ?? 'localhost:3000'}`
  )
}

/** POST one notification to a single FormSubmit inbox. Returns whether accepted. */
async function relayTo(
  inbox: string,
  origin: string,
  opts: { subject: string; fields: Record<string, string>; replyTo?: string },
): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${inbox}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: `${origin}/work/tarie`,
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
 * Send one notification email via FormSubmit, with inbox fallback. Returns whether
 * it was accepted by either inbox. Callers decide whether delivery is load-bearing
 * (new-access requests, where email is the only channel) or a side-channel
 * (extension requests, already recorded in the store + dashboard).
 */
export async function sendAccessNotification(
  request: Request,
  opts: { subject: string; fields: Record<string, string>; replyTo?: string },
): Promise<boolean> {
  const origin = originFrom(request)
  // Try the dedicated inbox first, then the activated contact inbox. The second is
  // only attempted if the first genuinely fails (a 403 sends nothing), so the owner
  // never gets a duplicate.
  const inboxes = [NOTIFY_INBOX, FALLBACK_INBOX].filter(
    (inbox, i, all) => inbox && all.indexOf(inbox) === i,
  )

  for (const inbox of inboxes) {
    if (await relayTo(inbox, origin, opts)) return true
  }
  console.error('[access notify] all relays failed; alert not delivered')
  return false
}
