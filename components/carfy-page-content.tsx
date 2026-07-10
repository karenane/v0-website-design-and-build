'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { Highlight } from '@/components/highlight'
import {
  CarfySparkle,
  CarfyStrategyDiagram,
  CarfyControlLegend,
  CarfyMultiTurnPhone,
} from '@/components/carfy-mocks'

/* ─── Section list — must mirror the <section id>s rendered below ─────────────
   Exported so the page can hand it to the shared CaseStudyBody shell.        */
export const carfySections = [
  { id: 'overview', label: 'Overview' },
  { id: 'product', label: 'Cars for You' },
  { id: 'goals', label: 'Goals' },
  { id: 'problem', label: 'The Problem' },
  { id: 'research', label: 'Research' },
  { id: 'vision', label: 'Design Principle' },
  { id: 'ai-strategy', label: 'Prompt to Intent' },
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
              <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white dark:border-zinc-800 dark:bg-zinc-900">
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
                <CarfySparkle className="size-3.5 text-[#EE60F1]" />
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
            <SectionLabel index="03">Conversation Design Goals</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Four goals shaped every turn of the conversation.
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

      {/* ── SECTION 6: DESIGN PRINCIPLE + THE DIALOGUE ──────────────── */}
      <section id="vision" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          {/* The vision — contained terracotta statement */}
          <Fade>
            <div className="rounded-2xl bg-[var(--highlight)] p-10 text-center dark:bg-[#b25533] md:p-16">
              <div className="mx-auto max-w-[680px]">
                <p className="mb-7 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                  Conversation Design Principle
                </p>
                <h2 className="text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white md:text-4xl lg:text-[2.6rem]">
                  Filters ask users to already know the answer. A prompt only asks them to
                  describe the need, and the dialogue resolves the rest.
                </h2>
              </div>
            </div>
          </Fade>

          {/* Designing the dialogue — the 3-step flow */}
          <Fade className="mt-16">
            <SectionLabel index="06">Designing the Dialogue</SectionLabel>
            <p className="mt-4 max-w-2xl text-lg leading-[1.7] text-[#555] dark:text-zinc-400">
              Three steps, one prompt: the user describes what they want in natural language,
              CarFY resolves that utterance into structured intent, and the answer comes back as
              a recommendation the user can act on.
            </p>
          </Fade>

          <ImageFigure
            className="mt-10"
            src="/images/carfy-flow.png"
            dark={{ src: '/images/carfy-flow-dark.png', width: 4434, height: 2762 }}
            alt="How CarFY AI works — ask CarFY AI, enter a prompt, then the AI recommends a matching car"
            width={2400}
            height={1495}
            caption="Ask → Enter a prompt → AI recommends"
          />

          {/* The dialogue in practice — a live multi-turn exchange, shown not described */}
          <Fade className="mt-20">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
              The Dialogue in Practice
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              A single prompt is the happy path, not the only path. When intent arrives
              underspecified, the system asks rather than guesses. Here is one exchange, turn
              by turn.
            </p>
          </Fade>

          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <Fade>
              <ol className="space-y-3">
                {dialogueTurns.map((t) => (
                  <li
                    key={t.turn}
                    className="rounded-2xl border border-[#E5E5E0] bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50"
                  >
                    <p className="font-mono text-xs font-bold text-[var(--highlight)]">{t.turn}</p>
                    <p className="mt-2 text-sm font-bold text-[#1A1A1A] dark:text-white">
                      {t.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#555] dark:text-zinc-400">
                      {t.body}
                    </p>
                  </li>
                ))}
              </ol>
            </Fade>
            <Fade>
              <CarfyMultiTurnPhone />
            </Fade>
          </div>
        </Container>
      </section>

      {/* ── SECTION 7: FROM PROMPT TO INTENT ────────────────────────── */}
      <section id="ai-strategy" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="07">From Prompt to Intent</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              One utterance resolves into intent, entities, and an action.
            </h2>
          </Fade>

          <Fade className="mt-8">
            <p className="max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              Under the hood, CarFY does the three jobs every conversational AI system has to do:
              recognise what the user intends, extract the entities that constrain it, and decide
              what the system does next. Those mechanics were decided early, together with the
              responsible-AI commitments: protecting user privacy through the data collection
              process, and avoiding the reinforcement of bias during training.
            </p>
          </Fade>

          {/* Inside the pipeline — the recommendation flow, named in NLU terms */}
          <Fade className="mt-14">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
              Inside the Pipeline
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              A prompt never hits the catalog directly. The interpret step is intent recognition
              and entity extraction: the system works out what the user is trying to do, then
              pulls out the constraints that shape it. The tags it creates, Kids Friendly,
              Cheapest, SUV, are slot-filling output: structured values the recommendation can be
              filtered and ranked against. The final step is dialogue management: deciding how a
              single utterance resolves into a system action, in this case a recommendation the
              user can accept, refine, or dismiss.
            </p>
          </Fade>

          <Fade className="mt-10">
            <CarfyStrategyDiagram />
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

          {/* Trust overview — full-width graphic; light / dark variants */}
          <ImageFigure
            className="mt-10"
            src="/images/carfy-trust-overview-light.png"
            dark={{ src: '/images/carfy-trust-overview-dark.png', width: 4032, height: 4562 }}
            alt="Building trust in CarFY AI — understanding the system and staying in control of its output"
            width={3902}
            height={4562}
          />

          {/* Mental Models — full-width prompt UI under the text */}
          <Fade className="mt-16">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
              Mental Models
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              I&rsquo;m leaning on the generative-AI interfaces customers already know, the
              chatbot pattern from tools like Claude and ChatGPT, to enhance the car-discovery
              flow. The interface is simple and direct, so I can explain what the AI will do
              and set the right expectations as users move through it.
            </p>
          </Fade>
          <ImageFigure
            className="mt-10"
            src="/images/carfy-prompts.jpg"
            alt="CarFY AI prompt interface — a familiar chatbot pattern with sample prompts"
            width={2400}
            height={984}
            caption="A familiar chatbot pattern, with sample prompts to lower the barrier"
          />

          {/* Conversation repair — two real error states */}
          <Fade className="mt-20">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
              Conversation Repair
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              AI systems are probabilistic and never 100% correct. Conversational AI has a
              standard practice for the moment a turn fails: conversation repair, the design of
              responses that get a dialogue back on track. The feedback has to be clear and
              explanatory so users can recalibrate their expectations, steer the output, or
              ignore it. <Highlight>Errors can be opportunities to build trust</Highlight>.
              Because the stakes here are low, I focus on user errors and user-perceived errors.
              Two repair states cover most of them, not enough context and incorrect input, and
              each response is written to teach a stronger next turn.
            </p>
          </Fade>

          <ImageFigure
            className="mt-12"
            src="/images/carfy-handling-errors-light.png"
            dark={{ src: '/images/carfy-handling-errors-dark.png', width: 3860, height: 3566 }}
            alt="Two CarFY AI conversation repair states — not enough context, and incorrect input — each explaining what happened and how the response teaches the user a stronger prompt"
            width={3860}
            height={3566}
          />

          {/* The output, and user control over it — full-width annotated screen, with the kept legend */}
          <div className="mt-24">
            <Fade>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                Turn-taking, and staying in control
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                The recommendation reads like a reply, not a search result. It explains why this
                car fits the prompt, tags it for quick scanning, and always ends its turn by
                handing control back. That handover is turn-taking design: every suggestion
                closes with three moves the user can make, so one-shot output becomes multi-turn
                control and no recommendation is a dead end.
              </p>
              <div className="mt-8">
                <CarfyControlLegend />
              </div>
            </Fade>
            <ImageFigure
              className="mt-12"
              src="/images/carfy-output-control-light.png"
              dark={{ src: '/images/carfy-output-control-dark.png', width: 2948, height: 2340 }}
              alt="The CarFY AI recommendation screen, annotated — accept the recommendation, ignore it and ask for another, or dismiss the assistant"
              width={2948}
              height={2340}
            />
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

/* ─── Theme-aware <Image> — swaps the source on the resolved color scheme ───
   Conditional render via next-themes, so each theme fetches only its own file.
   Falls back to the light source until mounted, matching the server output to
   avoid a hydration mismatch; these images sit below the fold, so they mount
   well before they scroll into view and never flash the wrong variant. */
function ThemeImage({
  light,
  dark,
  alt,
  className = '',
}: {
  light: { src: string; width: number; height: number }
  dark: { src: string; width: number; height: number }
  alt: string
  className?: string
}) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const variant = mounted && resolvedTheme === 'dark' ? dark : light
  return (
    <Image
      src={variant.src}
      alt={alt}
      width={variant.width}
      height={variant.height}
      sizes="(max-width: 1152px) 100vw, 1152px"
      className={className}
    />
  )
}

/* ─── Framed image + caption ───────────────────────────────────────────────
   Pass `dark` for a theme-matched variant; omit it for a single source.
   The frame is flat (no drop shadow) so the artwork blends into the page. */
function ImageFigure({
  src,
  dark,
  alt,
  caption,
  width,
  height,
  className = '',
}: {
  src: string
  dark?: { src: string; width: number; height: number }
  alt: string
  caption?: string
  width: number
  height: number
  className?: string
}) {
  return (
    <Fade className={className}>
      <figure>
        <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] dark:border-zinc-800">
          {dark ? (
            <ThemeImage
              light={{ src, width, height }}
              dark={dark}
              alt={alt}
              className="h-auto w-full"
            />
          ) : (
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="h-auto w-full"
            />
          )}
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

/* ─── Section content data ───────────────────────────────────────────────── */
const goals = [
  {
    index: '01',
    title: 'Fewer Turns to Completion',
    body: 'Every filter tweak and results scroll is another step between a user and a car. The dialogue is designed to compress that journey: from first utterance to a viable recommendation in the fewest possible turns.',
  },
  {
    index: '02',
    title: 'A Spectrum of Intent Clarity',
    body: 'Some users arrive knowing the exact make and model. Others only know they need a car for a trip. The dialogue has to serve both ends of that spectrum without forcing one to behave like the other.',
  },
  {
    index: '03',
    title: 'Recoverable Dialogue',
    body: 'Search dead-ends when nothing matches. A conversation never should. Every system turn leaves the user a way to refine, redirect, or recover, so no request ends at a wall.',
  },
  {
    index: '04',
    title: 'Language as the Interface',
    body: 'Anyone who can describe a trip can use the system. Natural language lowers the barrier to entry: no product knowledge, no filter taxonomy, just a sentence about what you need.',
  },
]

const dialogueTurns = [
  {
    turn: 'Turn 1',
    title: 'Underspecified intent',
    body: '“Something cheap for a family trip” gives a goal and a constraint, but no group size and no budget ceiling. Enough to start the dialogue, not enough to recommend.',
  },
  {
    turn: 'Turn 2',
    title: 'A clarifying question',
    body: 'The system asks for the two missing slots, group size and budget, instead of guessing or dumping results. Asking is a repair move: it keeps the dialogue recoverable.',
  },
  {
    turn: 'Turns 3 and 4',
    title: 'Intent resolved, reasoning shown',
    body: 'The user refines in plain language, no forms involved. The recommendation returns with its reasoning attached, so the user can judge the match rather than take it on faith.',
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
