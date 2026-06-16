import { NextResponse } from 'next/server'
import { originFrom, sendAccessNotification } from '@/lib/access/notify'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX = { name: 120, email: 200, note: 600 }

/**
 * POST { name, email, note?, company? } → a first-time visitor with no code asks
 * the owner for access. There's no session to key to, so we collect a name +
 * email and email the owner directly (FormSubmit). The owner replies with a
 * code. Email is the only delivery channel here, so the response reflects whether
 * it actually went out.
 */
export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; note?: unknown; company?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  // Honeypot — humans never see the `company` field, so a value means a bot.
  // Pretend success so it moves on.
  if (body.company) return NextResponse.json({ ok: true })

  const name = String(body.name ?? '').trim().slice(0, MAX.name)
  const email = String(body.email ?? '').trim().slice(0, MAX.email)
  const note = String(body.note ?? '').trim().slice(0, MAX.note)

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  const sent = await sendAccessNotification(request, {
    subject: `Tarié access request from ${name}`,
    replyTo: email,
    fields: {
      Name: name,
      Email: email,
      Message: note || '(none)',
      Requested: new Date().toISOString(),
      Page: `${originFrom(request)}/work/tarie`,
    },
  })

  if (!sent) {
    return NextResponse.json({ ok: false, reason: 'relay' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
