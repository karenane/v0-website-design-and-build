import { NextResponse } from 'next/server'
import { SITE_ORIGIN } from '@/lib/access/notify'

// TEMPORARY diagnostic — remove after debugging the prod relay. Token-gated so it
// isn't openly callable. Reports exactly what FormSubmit returns to THIS (Vercel)
// runtime for the access-notify relay, plus which code/inbox is live.
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const TOKEN = 'relaycheck-9f3a'

async function tryRelay(inbox: string, origin: string) {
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
        Name: 'Relay Debug',
        Message: 'relay debug — please ignore',
        _subject: '[DEBUG] relay probe',
        _template: 'table',
        _captcha: 'false',
      }),
    })
    return { origin, inbox, status: res.status, body: (await res.text()).slice(0, 300) }
  } catch (e) {
    return { origin, inbox, error: (e as Error).message }
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  if (url.searchParams.get('token') !== TOKEN) {
    return NextResponse.json({ ok: false }, { status: 404 })
  }

  const inbox = (process.env.ACCESS_NOTIFY_INBOX ?? 'naanaywrites@gmail.com').trim()
  const vercelOrigin = `https://${request.headers.get('host') ?? 'unknown'}`

  // Compare: canonical origin (what the new code uses) vs the actual request host.
  const canonical = await tryRelay(inbox, SITE_ORIGIN)
  const fromHost = await tryRelay(inbox, vercelOrigin)

  return NextResponse.json({
    marker: 'relay-debug-v1',
    deployedSiteOrigin: SITE_ORIGIN,
    inbox,
    notifyEnvSet: !!process.env.ACCESS_NOTIFY_INBOX,
    requestHost: request.headers.get('host'),
    canonical,
    fromHost,
  })
}
