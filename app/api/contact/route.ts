import { NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email'

export const runtime = 'nodejs'

// Inbox for contact-form messages. Lives only in server code so the address is never
// rendered on the page or shipped in the client bundle. NOTE: with Resend's no-domain
// sender, delivery only works to the Resend account's own email — verify a domain (and
// set RESEND_FROM) to reach a different inbox like this one.
const CONTACT_INBOX = (process.env.CONTACT_INBOX ?? 'karenane.ebi@gmail.com').trim()

const FRIENDLY_ERROR =
  'Something went wrong sending your message. Please try again in a moment, or reach me on LinkedIn.'

export async function POST(request: Request) {
  let payload: {
    name?: unknown
    email?: unknown
    message?: unknown
    company?: unknown
  }

  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const name = String(payload.name ?? '').trim().slice(0, 200)
  const email = String(payload.email ?? '').trim().slice(0, 200)
  const message = String(payload.message ?? '').trim().slice(0, 5000)

  // Honeypot field — humans never see it, so a value means a bot. Pretend success so
  // the bot moves on.
  if (payload.company) {
    return NextResponse.json({ ok: true })
  }

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { error: 'Please add your name, a valid email, and a message.' },
      { status: 400 },
    )
  }

  const sent = await sendEmail({
    to: CONTACT_INBOX,
    subject: `Portfolio message from ${name}`,
    replyTo: email,
    fields: { Name: name, Email: email, Message: message },
  })

  if (!sent) {
    return NextResponse.json({ error: FRIENDLY_ERROR }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
