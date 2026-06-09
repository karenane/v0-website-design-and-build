'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

interface DashboardImage {
  src: string
  alt: string
  overlay: string
}

const dashboardImages: DashboardImage[] = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Executive Overview',
    overlay:
      'Executive Overview — Governance participation signal across all 25 LGAs, synthesised in real time.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Dark mode',
    overlay:
      'Dark mode — Built for late-night governance sessions and field use.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Citizen Reports Feed',
    overlay:
      'Citizen Reports Feed — Every report, filtered by LGA, ward, category, and AI priority score.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Alerts & Escalations',
    overlay:
      'Alerts & Escalations — High-priority issues surface automatically before they become crises.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Tarié Intelligence',
    overlay:
      'Tarié Intelligence — An AI analyst that synthesises civic signal and answers questions about any LGA.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Demographics & Participation',
    overlay:
      'Demographics & Participation — Who is engaging, where, and how often.',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png',
    alt: 'Projects & Discrepancy Tracker',
    overlay:
      'Projects & Discrepancy Tracker — Official status vs citizen-reported reality, side by side.',
  },
]

export function DashboardStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleIndices, setVisibleIndices] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute('data-index') || '-1')
          if (entry.isIntersecting && index !== -1) {
            setVisibleIndices((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index].sort((a, b) => a - b)
              }
              return prev
            })
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '100px',
      }
    )

    const cards = containerRef.current?.querySelectorAll('[data-index]')
    cards?.forEach((card) => observer.observe(card))

    return () => {
      cards?.forEach((card) => observer.unobserve(card))
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-3xl px-6 py-20 lg:px-10"
    >
      <div className="space-y-12">
        {dashboardImages.map((image, index) => {
          const isVisible = visibleIndices.includes(index)
          const totalOffset = index * 60

          return (
            <div
              key={index}
              data-index={index}
              style={{
                transform: isVisible
                  ? `translateY(${totalOffset}px)`
                  : `translateY(${totalOffset + 40}px)`,
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className="relative overflow-hidden rounded-2xl bg-[#F5F4F0] shadow-lg"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={2480}
                height={1500}
                className="h-auto w-full object-cover"
              />

              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 max-w-xs">
                <div className="rounded-lg bg-[#1A1209]/85 px-4 py-3 text-sm text-[#F5F0E8]">
                  {image.overlay}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
