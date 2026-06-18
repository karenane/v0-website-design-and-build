'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { RefreshCw, ArrowRight, ThumbsUp, ThumbsDown, EyeOff } from 'lucide-react'
import { Highlight } from '@/components/highlight'

/* ─── Section list — must mirror the <section id>s rendered below ─────────────
   Exported so the page can hand it to the shared CaseStudyBody shell.        */
export const carfySections = [
  { id: 'overview', label: 'Overview' },
  { id: 'product', label: 'Cars for You' },
  { id: 'goals', label: 'Goals' },
  { id: 'problem', label: 'The Problem' },
  { id: 'research', label: 'Research' },
  { id: 'vision', label: 'AI Vision' },
  { id: 'ai-strategy', label: 'AI Strategy' },
  { id: 'trust', label: 'Building Trust' },
]

/* ─── Fade-in animation hook ─────────────────────────────────────────────── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ─── Counting stat hook ─────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1500) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            el.textContent = Math.round(eased * target).toLocaleString()
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])
  return ref
}

/* ─── Layout + animation wrappers ────────────────────────────────────────── */
function Container({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`max-w-6xl mx-auto px-6 lg:px-10 ${className}`}>{children}</div>
  )
}

function Fade({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useFadeIn()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: 0,
        transform: 'translateY(24px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      {children}
    </div>
  )
}

/* ─── Editorial section label — index + rule + eyebrow ───────────────────── */
function SectionLabel({
  index,
  children,
  className = '',
}: {
  index: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-mono text-xs font-bold text-[var(--highlight)]">{index}</span>
      <span className="h-px w-6 bg-[var(--highlight)]/40" aria-hidden />
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 dark:text-zinc-400">
        {children}
      </span>
    </div>
  )
}

/* ─── CarFY sparkle — the magenta four-point brand mark, used as an accent ── */
function CarfySparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.5c.6 5.4 3.6 8.4 9 9-5.4.6-8.4 3.6-9 9-.6-5.4-3.6-8.4-9-9 5.4-.6 8.4-3.6 9-9z"
        fill="currentColor"
      />
    </svg>
  )
}

/* CarFY product blue — only ever used inside product mockups, never page chrome */
const CARFY_BLUE = '#0A66FF'

/* ─── Main export ────────────────────────────────────────────────────────── */
export function CarfyPageContent() {
  return (
    <>
      {/* ── SECTION 1: OVERVIEW ─────────────────────────────────────── */}
      <section id="overview">
        {/* Product preview leads the case study — the brand key visual in a frame.
            Swap this still for a video or Lottie when the animated walkthrough is ready. */}
        <Container className="my-10 md:my-14">
          <Fade>
            <figure>
              <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
                <Image
                  src="/images/carfy-hero.jpg"
                  alt="CarFY AI — find a car that meets your needs and budget"
                  width={2400}
                  height={1286}
                  priority
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-center gap-2 text-sm text-neutral-500 dark:text-zinc-400">
                <CarfySparkle className="size-3.5 text-[#E83FD6]" />
                Enter CarFY AI — the product concept preview
              </figcaption>
            </figure>
          </Fade>
        </Container>

        <Container className="pt-10 md:pt-16">
          <Fade>
            <SectionLabel index="01">Overview</SectionLabel>
          </Fade>
          <Fade className="mt-8">
            <div className="max-w-3xl space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.72] first-letter:text-[var(--highlight)]">
                Automotive digital marketplaces act as intermediaries between car dealers and
                customers. They give buyers an extensive selection of cars across different
                years, models, and makes.
              </p>
              <p>
                These marketplaces, whether for rentals or buying, face the nuanced challenge of
                balancing individual expectations against practical availability. It is a complex
                matching problem that calls for a sophisticated solution.
              </p>
            </div>
          </Fade>
        </Container>

        {/* Opportunity — contained terracotta statement, within the page margin */}
        <Container className="my-16 md:my-24">
          <Fade>
            <div className="rounded-2xl bg-[var(--highlight)] p-10 text-center dark:bg-[#b25533] md:p-16">
              <div className="mx-auto max-w-[620px]">
                <p className="mb-7 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                  The Opportunity
                </p>
                <h2 className="text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white md:text-4xl lg:text-[2.5rem]">
                  AI/ML integration opens an avenue for value-added innovation and a transformed
                  user experience through strategic integration.
                </h2>
              </div>
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 2: CARS FOR YOU (the product) ───────────────────── */}
      <section id="product" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="02">Cars for You</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Cars for you.{' '}
              <span className="text-neutral-400 dark:text-zinc-500">CarFY, abbreviated.</span>
            </h2>
          </Fade>

          <Fade className="mt-8">
            <p className="max-w-3xl text-xl leading-[1.7] text-[#1A1A1A] dark:text-gray-100">
              An AI-powered agent for streamlining car discovery in Car-as-a-Service platforms,
              providing a personalized and enhanced user experience for customers.
            </p>
          </Fade>

          {/* Key benefits */}
          <Fade className="mt-12">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--highlight)]/30 bg-[var(--highlight)]/10 p-8">
                <p className="font-heading text-5xl font-extrabold tracking-tight text-[var(--highlight)] md:text-6xl">
                  <CountUp value={90} />%+
                </p>
                <p className="mt-3 text-base font-medium text-[#1A1A1A] dark:text-gray-100">
                  Reduction in the time it takes a customer to find a car.
                </p>
              </div>
              <div className="flex flex-col justify-center rounded-2xl border border-[#E5E5E0] bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900/50">
                <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">
                  Recommendations that understand intent
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-[#555] dark:text-zinc-400">
                  Fine-tuned to each user&rsquo;s specific motivation for needing a car, not just
                  raw filters and specs.
                </p>
              </div>
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 3: GOALS FOR AI INTEGRATION ─────────────────────── */}
      <section id="goals" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="03">Goals for AI Integration</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Four goals shaped every product decision.
            </h2>
          </Fade>

          <Fade className="mt-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {goals.map((goal) => (
                <div
                  key={goal.title}
                  className="flex h-full flex-col rounded-2xl border border-[#E5E5E0] bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <span className="font-mono text-xs font-bold text-[var(--highlight)]">
                    {goal.index}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#1A1A1A] dark:text-white">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">
                    {goal.body}
                  </p>
                </div>
              ))}
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 4: THE PROBLEM ──────────────────────────────────── */}
      <section id="problem" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="04">The Problem</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Users approach car rentals with a wide range of preferences and constraints.
            </h2>
          </Fade>

          <Fade className="mt-12">
            <div className="grid gap-5 sm:grid-cols-2">
              {problems.map((problem) => (
                <div
                  key={problem.title}
                  className="rounded-2xl border border-[#E5E5E0] bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[var(--highlight)]" />
                    <div>
                      <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">
                        {problem.title}
                      </h3>
                      <p className="mt-2 text-base leading-[1.7] text-[#555] dark:text-zinc-400">
                        {problem.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Fade>

          <Fade className="mt-10">
            <p className="max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              Many users end up compromising, selecting from limited available options. In some
              cases, they abandon the search entirely when no suitable match exists.
            </p>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 5: RESEARCH ─────────────────────────────────────── */}
      <section id="research" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="05">Research Insight</SectionLabel>
          </Fade>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {/* Insights */}
            <Fade>
              <ul className="space-y-4">
                {researchInsights.map((insight) => (
                  <li key={insight} className="flex gap-3 text-lg leading-[1.7] text-[#1A1A1A] dark:text-gray-100">
                    <span className="mt-1 text-[var(--highlight)]">→</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </Fade>

            {/* UX Research Method */}
            <Fade>
              <div className="border-t border-[#E5E5E0] pt-8 dark:border-zinc-800 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                  UX Research Method
                </p>
                <dl className="mt-6 space-y-5">
                  {researchMethods.map((method) => (
                    <div key={method.term}>
                      <dt className="text-base font-bold text-[#1A1A1A] dark:text-white">
                        {method.term}
                      </dt>
                      <dd className="mt-1 text-base leading-[1.65] text-[#555] dark:text-zinc-400">
                        {method.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Fade>
          </div>

          {/* Conclusion — emphasised */}
          <Fade className="mt-14">
            <p className="max-w-3xl text-xl leading-[1.7] text-[#1A1A1A] dark:text-gray-100">
              By shortening the time to find a car and ensuring recommended vehicles match what
              users actually need,{' '}
              <Highlight>rental rates rise and more searches convert</Highlight>.
            </p>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 6: AI VISION ────────────────────────────────────── */}
      <section id="vision" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          {/* The vision — contained terracotta statement */}
          <Fade>
            <div className="rounded-2xl bg-[var(--highlight)] p-10 text-center dark:bg-[#b25533] md:p-16">
              <div className="mx-auto max-w-[680px]">
                <p className="mb-7 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                  AI Vision
                </p>
                <h2 className="text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white md:text-4xl lg:text-[2.6rem]">
                  Intelligently match customers with their ideal car through a sophisticated,
                  single-prompt recommendation engine.
                </h2>
              </div>
            </div>
          </Fade>

          {/* How the AI agent works — the 3-step flow */}
          <Fade className="mt-16">
            <SectionLabel index="06">How the AI Agent Works</SectionLabel>
            <p className="mt-4 max-w-2xl text-lg leading-[1.7] text-[#555] dark:text-zinc-400">
              Three steps, one prompt: ask CarFY AI, describe what you want in natural language,
              and get a recommendation tuned to your needs and budget.
            </p>
          </Fade>

          <ImageFigure
            className="mt-10"
            src="/images/carfy-flow.png"
            alt="How CarFY AI works — ask CarFY AI, enter a prompt, then the AI recommends a matching car"
            width={2400}
            height={1495}
            caption="Ask → Enter a prompt → AI recommends"
          />
        </Container>
      </section>

      {/* ── SECTION 7: AI STRATEGY ──────────────────────────────────── */}
      <section id="ai-strategy" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="07">AI Strategy</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              A responsible strategy, decided from the get-go.
            </h2>
          </Fade>

          <Fade className="mt-8">
            <p className="max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              One critical component of building any AI product is having a strategy for how it
              will be developed, and making the important decisions early. That means meeting
              responsible-AI frameworks from day one: protecting user privacy through the data
              collection process, and avoiding the reinforcement of bias during training.
            </p>
          </Fade>

          {/* Role of AI + Machine Learning — two columns */}
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <Fade>
              <div className="border-t border-[#E5E5E0] pt-10 dark:border-zinc-800 h-full">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                  Role of AI
                </p>
                <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                  Personalized content and recommendations are areas where AI augmentation has
                  proven effective. I&rsquo;m using it to improve the digital experience of car
                  sourcing in the Car-as-a-Service automotive sector.
                </p>
              </div>
            </Fade>
            <Fade>
              <div className="border-t border-[#E5E5E0] pt-10 dark:border-zinc-800 h-full">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                  Machine Learning
                </p>
                <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                  ML transforms raw data into meaningful, context-aware insights. It refines its
                  performance through expanded data exposure, learning to digest complex
                  information, recognise intricate patterns, and uncover critical anomalies.
                </p>
              </div>
            </Fade>
          </div>

          {/* Netflix / Spotify proof point */}
          <Fade className="mt-12">
            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900/50 md:p-10">
              <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                ML techniques have been used by organisations like{' '}
                <span className="font-semibold text-[#E50914]">Netflix</span> and{' '}
                <span className="font-semibold text-[#1DB954]">Spotify</span> to revolutionise
                user experiences, delivering hyper-personalized recommendations that feel
                intuitively crafted for individual preferences.
              </p>
              <p className="mt-5 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                For CarFY, the ML algorithms represent a dynamic recommendation system that
                doesn&rsquo;t just suggest. It understands, anticipates, and personalizes. By
                processing vast datasets and accessing car catalogs from diverse dealers, it can
                generate recommendations ranging from platform-wide suggestions to granular,
                customer-specific ones, becoming progressively more precise as it learns. This
                approach is anchored in robust ethical-AI frameworks, balancing technological
                potential with responsible implementation.
              </p>
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 8: BUILDING TRUST ───────────────────────────────── */}
      <section id="trust" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="08">Building Trust in the AI System</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Trust comes from understanding the AI, and being able to control it.
            </h2>
          </Fade>
          <Fade className="mt-8">
            <p className="max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              To build trust in any AI system, users need to understand how the AI works and have
              flexible control over its output: to accept it, decline it, or ignore it.
            </p>
          </Fade>

          {/* Mental Models — real prompt UI */}
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
            <Fade>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                Mental Models
              </p>
              <p className="mt-5 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                I&rsquo;m leaning on the generative-AI interfaces customers already know, the
                chatbot pattern from tools like Claude and ChatGPT, to enhance the car-discovery
                flow. The interface is simple and direct, so I can explain what the AI will do
                and set the right expectations as users move through it.
              </p>
            </Fade>
            <ImageFigure
              src="/images/carfy-prompts.jpg"
              alt="CarFY AI prompt interface — a familiar chatbot pattern with sample prompts"
              width={2400}
              height={984}
              caption="A familiar chatbot pattern, with sample prompts to lower the barrier"
            />
          </div>

          {/* Handling Errors — concept mock */}
          <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
            <Fade className="lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                Handling Errors
              </p>
              <p className="mt-5 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                AI systems are probabilistic and never 100% correct. When something goes wrong,
                the feedback has to be clear and explanatory so users can recalibrate their
                expectations, steer the output, or ignore it.{' '}
                <Highlight>Errors can be opportunities to build trust</Highlight>. Because the
                stakes here are low, I focus on user errors and user-perceived errors, in service
                of optimising the customer experience.
              </p>
            </Fade>
            <Fade className="lg:order-1">
              {/* Concept illustration — swap for the real error-state screen when ready */}
              <ErrorMock />
            </Fade>
          </div>

          {/* User Control Design — concept mock */}
          <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
            <Fade>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                User Control Design
              </p>
              <p className="mt-5 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                Control is what turns a recommendation into a conversation. Every AI suggestion
                gives the user a clear way to accept it, decline it, or ignore it and ask for
                something else, so they always stay in the driver&rsquo;s seat.
              </p>
            </Fade>
            <Fade>
              {/* Concept illustration — swap for the real control UI when ready */}
              <ControlMock />
            </Fade>
          </div>
        </Container>
      </section>

      {/* ── FOOTER NAVIGATION ───────────────────────────────────────── */}
      <Container>
        <div className="py-16 border-t border-neutral-200 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            href="/work"
            className="text-sm font-semibold text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors uppercase tracking-widest"
          >
            ← Back to Work
          </Link>
          <Link href="/work/tarie" className="group inline-flex flex-col items-end gap-1 text-right">
            <span className="text-xs uppercase font-bold tracking-widest text-neutral-400 dark:text-zinc-500">
              Next Project
            </span>
            <span className="text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-[var(--highlight)] transition-colors">
              TARIÉ →
            </span>
          </Link>
        </div>
      </Container>
    </>
  )
}

/* ─── Count-up number, styled by its parent ──────────────────────────────── */
function CountUp({ value }: { value: number }) {
  const ref = useCountUp(value)
  return <span ref={ref}>0</span>
}

/* ─── Framed image + caption ─────────────────────────────────────────────── */
function ImageFigure({
  src,
  alt,
  caption,
  width,
  height,
  className = '',
}: {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
  className?: string
}) {
  return (
    <Fade className={className}>
      <figure>
        <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] shadow-xl dark:border-zinc-800">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="h-auto w-full"
          />
        </div>
        {caption && (
          <figcaption className="mt-3 text-center text-sm text-neutral-500 dark:text-zinc-400">
            {caption}
          </figcaption>
        )}
      </figure>
    </Fade>
  )
}

/* ─── Handling Errors — concept mock of a clear, recoverable error state ──── */
function ErrorMock() {
  return (
    <div
      className="rounded-2xl border border-[#E5E5E0] bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50"
      role="img"
      aria-label="Concept: CarFY AI explains it could not find an exact match and offers ways to recover"
    >
      <div className="mb-4 flex items-center gap-2">
        <span
          className="flex size-7 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${CARFY_BLUE}1A` }}
        >
          <CarfySparkle className="size-4 text-[#E83FD6]" />
        </span>
        <span className="text-xs font-semibold text-neutral-500 dark:text-zinc-400">CarFY AI</span>
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-neutral-100 p-4 text-sm leading-relaxed text-[#1A1A1A] dark:bg-zinc-800 dark:text-gray-100">
        I couldn&rsquo;t find an exact match for an SUV under{' '}
        <span className="font-semibold">$200/month</span>{' '}
        in your area. Here are the three closest options, or raise your budget a little and
        I&rsquo;ll try again.
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
          style={{ backgroundColor: CARFY_BLUE }}
        >
          <RefreshCw className="size-3.5" /> Adjust budget
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E0] px-4 py-2 text-xs font-semibold text-[#1A1A1A] dark:border-zinc-700 dark:text-gray-100">
          See closest matches
        </span>
      </div>
      <p className="mt-3 text-[11px] text-neutral-400 dark:text-zinc-500">
        Clear, explanatory feedback turns an error into a chance to recalibrate.
      </p>
    </div>
  )
}

/* ─── User Control Design — concept mock of accept / decline / ignore ─────── */
function ControlMock() {
  const controls = [
    { icon: <ThumbsUp className="size-3.5" />, label: 'Accept', primary: true },
    { icon: <ThumbsDown className="size-3.5" />, label: 'Not for me', primary: false },
    { icon: <EyeOff className="size-3.5" />, label: 'Ignore', primary: false },
  ]
  return (
    <div
      className="rounded-2xl border border-[#E5E5E0] bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50"
      role="img"
      aria-label="Concept: a CarFY AI recommendation card with accept, decline, and ignore controls"
    >
      {/* Recommendation card */}
      <div className="rounded-xl border border-[#E5E5E0] p-4 dark:border-zinc-800">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">Toyota MG SUV</p>
            <p className="text-xs text-neutral-500 dark:text-zinc-400">2019 Model · AED 2,000</p>
          </div>
          <div className="flex gap-1.5">
            <span
              className="rounded-md px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: `${CARFY_BLUE}1A`, color: CARFY_BLUE }}
            >
              Cheapest
            </span>
            <span className="rounded-md bg-[#E83FD6]/10 px-2 py-0.5 text-[10px] font-semibold text-[#E83FD6]">
              New in
            </span>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#555] dark:text-zinc-400">
          The most affordable SUV that matches your prompt. Want to keep it, or see something
          different?
        </p>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap gap-2">
        {controls.map((control) => (
          <span
            key={control.label}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
              control.primary
                ? 'text-white'
                : 'border border-[#E5E5E0] text-[#1A1A1A] dark:border-zinc-700 dark:text-gray-100'
            }`}
            style={control.primary ? { backgroundColor: CARFY_BLUE } : undefined}
          >
            {control.icon} {control.label}
          </span>
        ))}
      </div>
      <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold" style={{ color: CARFY_BLUE }}>
        See another option <ArrowRight className="size-3.5" />
      </p>
    </div>
  )
}

/* ─── Section content data ───────────────────────────────────────────────── */
const goals = [
  {
    index: '01',
    title: 'Competitive Differentiation',
    body: 'Leveraging advanced AI/ML to create a distinctive market position that sets the solution apart from traditional automotive sales approaches.',
  },
  {
    index: '02',
    title: 'Hyper-Personalized Experience',
    body: 'Using intelligent algorithms to deliver precision-targeted recommendations, transforming customer interactions from transactional to deeply contextual.',
  },
  {
    index: '03',
    title: 'Unique Value Proposition',
    body: 'Developing a sophisticated recommendation ecosystem that demonstrates an exceptional understanding of customer needs, preferences, and future requirements.',
  },
  {
    index: '04',
    title: 'Sales Funnel Optimization',
    body: 'Implementing data-driven AI strategies to streamline the journey, reduce friction, and increase conversion through adaptive engagement.',
  },
]

const problems = [
  {
    title: 'Budget considerations',
    body: 'Pricing significantly influences rental decisions, and customers weigh it heavily when sourcing a car.',
  },
  {
    title: 'Car preferences',
    body: 'Customers range from highly specific to completely flexible. Many seek particular features or precise make and model specifications.',
  },
  {
    title: 'A spectrum of motivation',
    body: 'Some individuals have crystal-clear transportation requirements; others are uncertain about their exact needs.',
  },
  {
    title: 'Compromise and abandonment',
    body: 'With limited options, many users settle for a lesser match, and some abandon the search altogether.',
  },
]

const researchInsights = [
  'Customers factor in both budget and needs when sourcing a car.',
  'They are mostly flexible with car preferences, given the nature of the marketplace.',
  'They have the opportunity to easily compare different car models and prices.',
]

const researchMethods = [
  {
    term: 'Customer Feedback Analysis',
    body: 'Reviewing customer feedback to identify recurring themes and areas for improvement.',
  },
  {
    term: 'Customer Journey Mapping',
    body: 'Visualising the experience from initial contact to post-purchase to surface friction points.',
  },
  {
    term: 'Surveys & Questionnaires',
    body: 'Structured surveys for quantitative data on customer satisfaction and preferences.',
  },
]
