'use client'

import React from 'react'
import { X, Mic, Plus, Check, RefreshCw, Image as ImageIcon } from 'lucide-react'

/* ─────────────────────────────────────────────────────────────────────────
   CarFY product mockups — faithful, themeable recreations of the real app
   states, built from the design source files (Figma SVG exports).

   These live as code (not flat screenshots) so they stay crisp, animate, and
   read as the designer's actual thinking about each AI state. The product
   screen is always light: it is a product surface, not page chrome, so it
   keeps its own palette regardless of the case study's light/dark mode.

   Palette is taken verbatim from the CarFY design files:
     #007BFE  product blue   (CTAs, links, send/mic)
     #EE60F1  brand sparkle  (magenta)
     #F99B53  sparkle accent (orange)
     #FFC200  sparkle accent (yellow)
     #F4F6F5  chat bubble / surface grey
     #30B0C7 / #AF52DE / #EE60F1  recommendation tag colours
   ──────────────────────────────────────────────────────────────────────── */

const BLUE = '#007BFE'
const PINK = '#EE60F1'
const INK = '#212226'

/* ─── Brand sparkle — the four-point magenta mark ─────────────────────────── */
export function CarfySparkle({
  className = '',
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 1.5c.6 5.4 3.6 8.4 9 9-5.4.6-8.4 3.6-9 9-.6-5.4-3.6-8.4-9-9 5.4-.6 8.4-3.6 9-9z"
        fill="currentColor"
      />
    </svg>
  )
}

/* ─── iOS status-bar glyphs (signal / wifi / battery) ─────────────────────── */
function StatusGlyphs() {
  return (
    <span className="flex items-center gap-1 text-[#212226]">
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden>
        <rect x="0" y="7" width="3" height="4" rx="1" />
        <rect x="4.5" y="5" width="3" height="6" rx="1" />
        <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
        <rect x="13.5" y="0" width="3" height="11" rx="1" />
      </svg>
      <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden>
        <path d="M8 2.2c2.4 0 4.6.9 6.2 2.4l-1.3 1.4A7 7 0 0 0 8 4.2a7 7 0 0 0-4.9 1.8L1.8 4.6A9 9 0 0 1 8 2.2Z" />
        <path d="M8 5.6c1.5 0 2.8.6 3.8 1.5l-1.4 1.5A3.4 3.4 0 0 0 8 7.6c-.9 0-1.7.3-2.4.9L4.2 7C5.2 6.1 6.5 5.6 8 5.6Z" />
        <circle cx="8" cy="9.6" r="1.4" />
      </svg>
      <span className="flex items-center gap-0.5">
        <span className="flex h-[11px] w-[22px] items-center rounded-[3px] border border-[#212226]/40 p-[1.5px]">
          <span className="h-full w-[78%] rounded-[1.5px] bg-[#212226]" />
        </span>
        <span className="h-[4px] w-[1.5px] rounded-r-sm bg-[#212226]/40" />
      </span>
    </span>
  )
}

/* ─── Phone frame — titanium bezel + dynamic island + status bar ──────────── */
function PhoneFrame({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[300px] ${className}`}>
      <div className="rounded-[2.75rem] bg-neutral-900 p-2.5 shadow-2xl ring-1 ring-black/10 dark:ring-white/10">
        <div className="relative overflow-hidden rounded-[2.3rem] bg-white">
          {/* status bar + dynamic island */}
          <div className="relative flex h-10 items-center justify-between px-6 text-[13px] font-semibold text-[#212226]">
            <span>1:47</span>
            <span className="absolute left-1/2 top-2 h-[24px] w-[84px] -translate-x-1/2 rounded-full bg-neutral-900" />
            <StatusGlyphs />
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

/* ─── Chat header — eyebrow + title + sparkle + close affordance ──────────── */
function ChatHeader({ highlightClose = false }: { highlightClose?: boolean }) {
  return (
    <div className="px-5 pt-1">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            Find your preferred car
          </p>
          <h4 className="mt-0.5 flex items-center gap-1.5 text-[19px] font-bold leading-none text-[#212226]">
            Ask CarFY AI
            <CarfySparkle className="size-[15px]" style={{ color: PINK }} />
          </h4>
        </div>
        <span
          className={`flex size-7 items-center justify-center rounded-full text-neutral-500 transition ${
            highlightClose ? 'bg-neutral-100 ring-2 ring-[#007BFE]' : 'bg-neutral-100'
          }`}
          aria-hidden
        >
          <X className="size-4" />
        </span>
      </div>
    </div>
  )
}

/* ─── Privacy / data-use banner ───────────────────────────────────────────── */
function PrivacyBanner() {
  return (
    <p className="px-5 pt-2 text-[9.5px] leading-relaxed text-neutral-400">
      By messaging CarFY, you accept our{' '}
      <span className="font-medium" style={{ color: BLUE }}>
        terms
      </span>{' '}
      and have read our{' '}
      <span className="font-medium" style={{ color: BLUE }}>
        privacy policy
      </span>
      . Your information is protected and is only used to recommend automobiles to you.
    </p>
  )
}

/* ─── Avatars ─────────────────────────────────────────────────────────────── */
function UserAvatar() {
  return (
    <span
      className="size-6 shrink-0 rounded-lg"
      style={{ background: 'linear-gradient(135deg, #F99B53 0%, #EE60F1 100%)' }}
      aria-hidden
    />
  )
}

function AiAvatar() {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-black/5">
      <CarfySparkle className="size-3.5" style={{ color: PINK }} />
    </span>
  )
}

/* ─── Message bubbles ─────────────────────────────────────────────────────── */
function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end justify-end gap-2">
      <div className="max-w-[78%] rounded-2xl rounded-br-md bg-[#F4F6F5] px-3.5 py-2.5 text-[12px] leading-snug text-[#212226]">
        {children}
      </div>
      <UserAvatar />
    </div>
  )
}

function AiBubble({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="flex items-start gap-2">
      <AiAvatar />
      <div
        className={`${
          wide ? 'max-w-[88%]' : 'max-w-[82%]'
        } rounded-2xl rounded-tl-md bg-[#F4F6F5] px-3.5 py-3 text-[12px] leading-relaxed text-[#212226]`}
      >
        {children}
      </div>
    </div>
  )
}

/* ─── Input bar ───────────────────────────────────────────────────────────── */
function InputBar() {
  return (
    <div className="border-t border-neutral-100 px-5 py-3">
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-neutral-400">Tell CarFY AI what you want..</span>
        <Mic className="size-4" style={{ color: BLUE }} />
      </div>
      <div className="mt-2.5 flex items-center gap-3 text-neutral-300">
        <ImageIcon className="size-[15px]" />
        <Plus className="size-[15px]" />
      </div>
    </div>
  )
}

/* ─── Side-profile SUV illustration for the recommendation card ───────────── */
function SuvGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 64" className={className} aria-hidden role="img">
      <defs>
        <linearGradient id="suvBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D5DBE3" />
          <stop offset="1" stopColor="#AAB2C0" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="64" cy="56" rx="52" ry="4" fill="#000" opacity="0.06" />
      {/* lower body */}
      <path
        d="M10 40c0-4 3-7 8-8l14-3c4-4 10-8 18-9 12-1.5 22 0 30 4l16 2c6 1 12 3 14 7 1 2 1 5 1 7 0 2-2 4-5 4H15c-3 0-5-2-5-5z"
        fill="url(#suvBody)"
      />
      {/* cabin / roof */}
      <path
        d="M40 22c5-4 11-7 18-7 9 0 15 3 20 7l3 5H37z"
        fill="url(#suvBody)"
      />
      {/* windows */}
      <path d="M44 22c4-3 8-4 13-4v6H42z" fill="#6B7280" opacity="0.85" />
      <path d="M61 18c7 0 12 2 16 6l1 2H61z" fill="#6B7280" opacity="0.85" />
      {/* wheels */}
      <circle cx="38" cy="48" r="9" fill="#2B2F36" />
      <circle cx="38" cy="48" r="3.6" fill="#AAB2C0" />
      <circle cx="92" cy="48" r="9" fill="#2B2F36" />
      <circle cx="92" cy="48" r="3.6" fill="#AAB2C0" />
    </svg>
  )
}

/* ─── Recommendation tag pill (outlined, coloured) ────────────────────────── */
function RecTag({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="rounded-md border px-1.5 py-[2px] text-[8.5px] font-semibold leading-none"
      style={{ color, borderColor: `${color}66` }}
    >
      {label}
    </span>
  )
}

/* ─── The recommendation card (shared by output state + strategy diagram) ─── */
function RecCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-xl bg-white">
      <div className="flex items-center justify-center rounded-lg bg-[#F4F6F5] px-3 py-2">
        <SuvGlyph className={compact ? 'h-9 w-auto' : 'h-12 w-auto'} />
      </div>
      <p className="mt-2 text-[12px] font-bold text-[#212226]">Toyota MG SUV - 2019 Model</p>
      <p className="text-[11px] font-semibold text-[#212226]">AED 2000</p>
      <p className="text-[8.5px] text-neutral-400">75% off, Lowest price online</p>
      <div className="mt-1.5 flex flex-wrap gap-1">
        <RecTag label="Cheapest" color="#30B0C7" />
        <RecTag label="New In" color="#AF52DE" />
        <RecTag label="Kids friendly" color="#EE60F1" />
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   STATE 1 — Output / recommendation (the happy path)
   ═══════════════════════════════════════════════════════════════════════════ */
export function CarfyOutputPhone({ highlightClose = false }: { highlightClose?: boolean }) {
  return (
    <PhoneFrame>
      <ChatHeader highlightClose={highlightClose} />
      <PrivacyBanner />
      <div className="space-y-3 px-4 pb-2 pt-3">
        <UserBubble>
          I want a car with enough space for kids at the back. My budget is AED 1,300 per month.
        </UserBubble>
        <AiBubble wide>
          <RecCard />
          <p className="mt-2.5 text-[11px] leading-relaxed text-[#212226]">
            For a kids friendly car and a budget of AED 1,300, the Toyota MG SUV is the right pick.
            To see all the specs and features of this, car go to car details.
          </p>
          <p className="mt-2 text-[11px] text-neutral-500">Would like a different option?</p>
        </AiBubble>
        {/* primary CTA */}
        <div className="px-1 pb-1 pt-1">
          <span
            className="flex w-full items-center justify-center rounded-xl py-2.5 text-[12.5px] font-bold text-white"
            style={{ backgroundColor: BLUE }}
          >
            Show car details
          </span>
        </div>
      </div>
      <InputBar />
    </PhoneFrame>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   STATE 2 — Error: not enough context (under-specified prompt)
   ═══════════════════════════════════════════════════════════════════════════ */
export function CarfyErrorContext() {
  return (
    <PhoneFrame>
      <ChatHeader />
      <PrivacyBanner />
      <div className="space-y-3 px-4 pb-6 pt-3">
        <UserBubble>show me cars</UserBubble>
        <AiBubble>
          I don&rsquo;t have enough context to respond to your question. If you provide more context
          like
          <ul className="mt-2 space-y-1">
            {['The type of car you want', 'Your budget', 'Reason for searching for a car'].map(
              (item) => (
                <li key={item} className="flex gap-1.5">
                  <span className="mt-[3px] size-1 shrink-0 rounded-full bg-neutral-400" />
                  <span>{item}</span>
                </li>
              ),
            )}
          </ul>
          <p className="mt-2">I will suggest options for you.</p>
        </AiBubble>
      </div>
      <InputBar />
    </PhoneFrame>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   STATE 3 — Error: out of scope (off-topic prompt)
   ═══════════════════════════════════════════════════════════════════════════ */
export function CarfyErrorScope() {
  return (
    <PhoneFrame>
      <ChatHeader />
      <PrivacyBanner />
      <div className="space-y-3 px-4 pb-6 pt-3">
        <UserBubble>why is the weather annoying today and whose fault is that?</UserBubble>
        <AiBubble>
          I don&rsquo;t have enough context to respond to that. I&rsquo;m trained to
          <ul className="mt-2 space-y-1">
            {['Recommend cars for you', 'Suggest personalizations for your car'].map((item) => (
              <li key={item} className="flex gap-1.5">
                <span className="mt-[3px] size-1 shrink-0 rounded-full bg-neutral-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2">Ask me a question relating to what I&rsquo;m trained for.</p>
        </AiBubble>
      </div>
      <InputBar />
    </PhoneFrame>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   STATE 4 — Multi-turn dialogue: underspecified intent → clarifying question →
   refined slots → grounded recommendation with reasoning
   ═══════════════════════════════════════════════════════════════════════════ */
export function CarfyMultiTurnPhone({ className = '' }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <ChatHeader />
      <PrivacyBanner />
      <div className="space-y-3 px-4 pb-2 pt-3">
        <UserBubble>Something cheap for a family trip</UserBubble>
        <AiBubble>
          Happy to help. Two quick questions so the recommendation fits:
          <ul className="mt-2 space-y-1">
            {['How many people are travelling?', 'What monthly budget works for you?'].map(
              (item) => (
                <li key={item} className="flex gap-1.5">
                  <span className="mt-[3px] size-1 shrink-0 rounded-full bg-neutral-400" />
                  <span>{item}</span>
                </li>
              ),
            )}
          </ul>
        </AiBubble>
        <UserBubble>5 of us, and under AED 2,500 a month</UserBubble>
        <AiBubble wide>
          <RecCard compact />
          <p className="mt-2.5 text-[11px] leading-relaxed text-[#212226]">
            Five seats, kids friendly, and AED 2,000 a month keeps you under budget. The Toyota
            MG SUV is the strongest match for your trip.
          </p>
          <p className="mt-2 text-[11px] text-neutral-500">Would you like a different option?</p>
        </AiBubble>
      </div>
      <InputBar />
    </PhoneFrame>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   User-control legend — accept / ignore / dismiss, annotating the output state
   ═══════════════════════════════════════════════════════════════════════════ */
export function CarfyControlLegend() {
  const controls = [
    {
      icon: <Check className="size-4" />,
      label: 'Accept the recommendation',
      hint: '“Show car details” opens the full specs and moves the user forward.',
      tone: 'primary' as const,
    },
    {
      icon: <RefreshCw className="size-4" />,
      label: 'Ignore it, ask for another',
      hint: '“Would like a different option?” keeps the conversation open, no dead end.',
      tone: 'neutral' as const,
    },
    {
      icon: <X className="size-4" />,
      label: 'Dismiss the assistant',
      hint: 'The close control hands the user straight back to normal browsing.',
      tone: 'neutral' as const,
    },
  ]
  return (
    <ul className="space-y-3">
      {controls.map((c) => (
        <li
          key={c.label}
          className="flex items-start gap-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50"
        >
          <span
            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full"
            style={
              c.tone === 'primary'
                ? { backgroundColor: BLUE, color: '#fff' }
                : { backgroundColor: 'rgba(0,123,254,0.1)', color: BLUE }
            }
          >
            {c.icon}
          </span>
          <div>
            <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">{c.label}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#555] dark:text-zinc-400">
              {c.hint}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   AI STRATEGY — the recommendation pipeline (recreates the architecture board)
   prompt → interpret & tag → analysis + direct query → recommendation → output
   ═══════════════════════════════════════════════════════════════════════════ */

function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-1.5" aria-hidden>
      {label && (
        <span className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--highlight)]">
          {label}
        </span>
      )}
      <svg width="14" height="22" viewBox="0 0 14 22" className="text-[var(--highlight)]/50">
        <path
          d="M7 0v16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          fill="none"
        />
        <path d="M7 21l-4-6h8z" fill="currentColor" />
      </svg>
    </div>
  )
}

function StageCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-xl border border-[#E5E5E0] bg-white p-4 text-center shadow-sm dark:border-zinc-700 dark:bg-zinc-900 ${className}`}
    >
      {children}
    </div>
  )
}

export function CarfyStrategyDiagram() {
  const strategyTags = [
    { label: 'Kids Friendly', color: '#30B0C7' },
    { label: 'Cheapest', color: '#AF52DE' },
    { label: 'SUV', color: '#EE60F1' },
    { label: 'New In', color: '#F99B53' },
    { label: 'Luxury', color: '#30B0C7' },
    { label: 'Mercedes', color: '#AF52DE' },
    { label: 'Brand new', color: '#EE60F1' },
    { label: 'Price', color: '#F99B53' },
  ]
  return (
    <figure className="mx-auto max-w-2xl rounded-2xl border border-[#E5E5E0] bg-neutral-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/40 md:p-8">
      {/* 1 — user prompt */}
      <StageCard className="mx-auto max-w-[240px]">
        <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">User prompt</p>
        <p className="mt-1 text-xs text-[#555] dark:text-zinc-400">
          A request in natural language
        </p>
      </StageCard>

      <FlowArrow label="prompt" />

      {/* 2 — the CarFY engine: interpret → tag → analyse → recommend */}
      <div className="relative rounded-2xl border-2 border-dashed border-[var(--highlight)]/35 bg-white px-4 pb-5 pt-6 dark:bg-zinc-900/30 md:px-6">
        <span className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-md bg-[var(--highlight)] px-2.5 py-1 text-[11px] font-bold text-white">
          <CarfySparkle className="size-3" style={{ color: '#fff' }} />
          CarFY engine
        </span>

        {/* interpret prompt → create tags */}
        <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-500 dark:text-zinc-400">
          Interpret prompt
        </p>
        <StageCard>
          <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">Create tags</p>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {strategyTags.map((t) => (
              <RecTag key={t.label} label={t.label} color={t.color} />
            ))}
          </div>
        </StageCard>

        <FlowArrow />

        {/* parallel: analysis + direct querying */}
        <div className="grid gap-3 sm:grid-cols-2">
          <StageCard>
            <p className="text-[13px] font-bold leading-snug text-[#1A1A1A] dark:text-white">
              AI analysis of user context &amp; bio data
            </p>
          </StageCard>
          <StageCard>
            <p className="text-[13px] font-bold leading-snug text-[#1A1A1A] dark:text-white">
              Direct querying
            </p>
          </StageCard>
        </div>

        <FlowArrow />

        {/* recommendation system */}
        <StageCard className="text-left">
          <p className="text-center text-sm font-bold text-[#1A1A1A] dark:text-white">
            Recommendation system
          </p>
          <ul className="mx-auto mt-3 max-w-[320px] space-y-1.5">
            {[
              'Search database for makes and models',
              'Utilize tags for database search',
              'Combine different methods',
            ].map((item) => (
              <li
                key={item}
                className="flex gap-2 text-xs leading-relaxed text-[#555] dark:text-zinc-400"
              >
                <span className="mt-[5px] size-1 shrink-0 rounded-full bg-[var(--highlight)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </StageCard>
      </div>

      <FlowArrow label="output" />

      {/* 3 — output: a recommendation */}
      <div className="mx-auto max-w-[240px] rounded-xl border border-[#E5E5E0] bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.12em] text-neutral-500 dark:text-zinc-400">
          Output
        </p>
        <RecCard compact />
      </div>

      <figcaption className="mt-6 text-center text-sm text-neutral-500 dark:text-zinc-400">
        How a single prompt becomes a recommendation, end to end.
      </figcaption>
    </figure>
  )
}
