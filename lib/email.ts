/**
 * Transactional email via Resend.
 *
 * Replaces FormSubmit, whose CDN (Cloudflare) blocks Vercel's serverless IPs with a
 * bot challenge — so FormSubmit can't be called server-side from production at all.
 * Resend is built for serverless and delivers reliably from Vercel.
 *
 * Used by the access-gate alerts (lib/access/notify.ts) and the contact form
 * (app/api/contact/route.ts). Server-only — never import from a client component.
 *
 * Requires RESEND_API_KEY. The from address defaults to Resend's onboarding@resend.dev,
 * which (with no verified domain) can ONLY deliver to the Resend account's own email.
 * Verify a domain in Resend and set RESEND_FROM=alerts@karenane.xyz to send anywhere.
 */
import { Resend } from 'resend'

const apiKey = process.env.RESEND_API_KEY
const resend = apiKey ? new Resend(apiKey) : null

// Sender. onboarding@resend.dev needs no DNS setup but only reaches the Resend
// account owner's address; set RESEND_FROM once a domain is verified.
const FROM = (process.env.RESEND_FROM ?? 'Karenane <onboarding@resend.dev>').trim()

/** Whether email can actually be sent (RESEND_API_KEY present). */
export function emailConfigured(): boolean {
  return !!resend
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderHtml(fields: Record<string, string>): string {
  const rows = Object.entries(fields)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#1f1813;vertical-align:top">${escapeHtml(
          k,
        )}</td><td style="padding:6px 0;color:#3f3a36;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join('')
  return `<table style="border-collapse:collapse;font-family:ui-sans-serif,system-ui,sans-serif;font-size:14px;line-height:1.6">${rows}</table>`
}

function renderText(fields: Record<string, string>): string {
  return Object.entries(fields)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
}

/** Send one notification email, rendered from `fields`. Returns whether Resend
 *  accepted it. Never throws. */
export async function sendEmail(opts: {
  to: string | string[]
  subject: string
  fields: Record<string, string>
  replyTo?: string
}): Promise<boolean> {
  if (!resend) {
    console.error('[email] RESEND_API_KEY not set — cannot send')
    return false
  }
  try {
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: opts.to,
      subject: opts.subject,
      ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
      html: renderHtml(opts.fields),
      text: renderText(opts.fields),
    })
    if (error) {
      console.error('[email] resend rejected:', JSON.stringify(error))
      return false
    }
    return !!data?.id
  } catch (e) {
    console.error('[email] send threw:', (e as Error).message)
    return false
  }
}
