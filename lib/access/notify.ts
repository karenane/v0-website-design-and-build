/**
 * Email notifications for the Tarié access gate.
 *
 * Delivery goes through Resend (see lib/email.ts). The owner inbox lives only in
 * server code (this file is imported solely by route handlers), so it never ships to
 * the browser. Server-only — never import from a client component.
 */
import { sendEmail } from '@/lib/email'

// Canonical site origin, used for absolute links inside the alert emails (the admin
// dashboard, the case study). Override with SITE_ORIGIN if the domain ever changes.
export const SITE_ORIGIN = (process.env.SITE_ORIGIN ?? 'https://www.karenane.xyz').replace(
  /\/+$/,
  '',
)

// Where access-gate alerts go. Override with ACCESS_NOTIFY_INBOX. Note: with Resend's
// no-domain sender this must be the Resend account's own email; verify a domain to
// deliver elsewhere.
const NOTIFY_INBOX = (process.env.ACCESS_NOTIFY_INBOX ?? 'naanaywrites@gmail.com').trim()

/**
 * Send one access-gate notification. Returns whether it was accepted. Callers decide
 * whether delivery is load-bearing (new-access requests, where email is the only
 * channel) or a side-channel (extension requests, already in the store + dashboard).
 */
export async function sendAccessNotification(opts: {
  subject: string
  fields: Record<string, string>
  replyTo?: string
}): Promise<boolean> {
  return sendEmail({
    to: NOTIFY_INBOX,
    subject: opts.subject,
    fields: opts.fields,
    replyTo: opts.replyTo,
  })
}
