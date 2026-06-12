'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputStyles =
  'mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground'

const labelStyles =
  'text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus('sending')
    setError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          company: data.get('company'),
        }),
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: string
        } | null
        throw new Error(body?.error ?? 'Something went wrong.')
      }

      form.reset()
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please try again.',
      )
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-background p-6">
        <CheckCircle2 className="size-8 text-emerald-600 dark:text-emerald-400" />
        <div>
          <p className="font-heading text-lg font-semibold tracking-tight text-foreground">
            Message sent.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Thanks for reaching out — your message is on its way to my inbox
            and I&apos;ll get back to you soon.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="contact-name" className={labelStyles}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={200}
          placeholder="Your name"
          className={inputStyles}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className={labelStyles}>
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={200}
          placeholder="you@example.com"
          className={inputStyles}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelStyles}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={5}
          placeholder="What would you like to talk about?"
          className={`${inputStyles} resize-y`}
        />
      </div>

      {/* Honeypot — hidden from people, bots fill it in */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {status === 'error' && error ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}

      <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Goes straight to my inbox.
        </p>
      </div>
    </form>
  )
}
