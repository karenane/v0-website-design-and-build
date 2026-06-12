import { NextResponse } from 'next/server'

// Inbox for contact-form messages. Lives only in server code so the address
// is never rendered on the page or shipped in the client bundle.
const CONTACT_INBOX = process.env.CONTACT_INBOX ?? 'karenane.ebi@gmail.com'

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

  // Honeypot field — humans never see it, so a value means a bot. Pretend
  // success so the bot moves on.
  if (payload.company) {
    return NextResponse.json({ ok: true })
  }

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { error: 'Please add your name, a valid email, and a message.' },
      { status: 400 },
    )
  }

  // FormSubmit rejects requests without an Origin/Referer and activates the
  // form per domain, so forward the origin the visitor actually came from.
  const origin =
    request.headers.get('origin') ??
    `https://${request.headers.get('host') ?? 'localhost:3000'}`

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${CONTACT_INBOX}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: origin,
          Referer: `${origin}/contact`,
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      },
    )

    const result = (await response.json().catch(() => null)) as {
      success?: string | boolean
      message?: string
    } | null

    if (!response.ok || !result || String(result.success) === 'false') {
      console.error(
        'FormSubmit relay failed:',
        response.status,
        result?.message ?? '(no message)',
      )
      return NextResponse.json({ error: FRIENDLY_ERROR }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: FRIENDLY_ERROR }, { status: 502 })
  }
}
