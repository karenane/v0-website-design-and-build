/**
 * Best-effort email notifications for the Tarié access gate.
 *
 * Reuses FormSubmit — the same relay the contact form uses — so there are no new
 * credentials to manage. The owner inbox lives only in server code (this file is
 * imported solely by route handlers), so it never ships to the browser.
 *
 * ONE-TIME SETUP: FormSubmit activates per inbox. The very first notification to
 * a new address triggers a confirmation email to that inbox; until the owner
 * clicks the activation link, deliveries are held. After that it just works.
 *
 * Server-only. Never import from a client component.
 */

// Where access-gate alerts go. Distinct from the contact form's inbox; override
// per environment with ACCESS_NOTIFY_INBOX if needed.
const NOTIFY_INBOX = process.env.ACCESS_NOTIFY_INBOX ?? 'naanaywrites@gmail.com'

/** The visitor's origin, used so FormSubmit accepts the request (it requires an
 *  Origin/Referer and activates per domain). Falls back to the Host header. */
export function originFrom(request: Request): string {
  return (
    request.headers.get('origin') ??
    `https://${request.headers.get('host') ?? 'localhost:3000'}`
  )
}

/**
 * Send one notification email via FormSubmit. Returns whether it was accepted.
 * Callers decide whether delivery is load-bearing (new-access requests, where
 * email is the only channel) or a side-channel (extension requests, already
 * recorded in the store + dashboard).
 */
export async function sendAccessNotification(
  request: Request,
  opts: { subject: string; fields: Record<string, string>; replyTo?: string },
): Promise<boolean> {
  const origin = originFrom(request)
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${NOTIFY_INBOX}`, {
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
        '[access notify] relay failed:',
        res.status,
        result?.message ?? '(no message)',
      )
    }
    return ok
  } catch (e) {
    console.error('[access notify] error:', (e as Error).message)
    return false
  }
}
