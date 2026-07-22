'use client'

import { useState, useEffect } from 'react'
import { ShieldCheck } from 'lucide-react'

export function formatRemaining(ms: number): string {
  const totalMin = Math.floor(ms / 60000)
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  if (h > 0) return `${h}h ${m}m`
  if (totalMin > 0) return `${m}m`
  return '<1m'
}

export function RoleChip({ expiresAt, unlimited }: { expiresAt: number; unlimited?: boolean }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (unlimited) return
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [unlimited])

  const remaining = expiresAt - now
  if (!unlimited && remaining <= 0) return null
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-xs">
      <ShieldCheck className="size-3.5 text-[var(--highlight)]" />
      <span className="font-medium text-[var(--highlight)]">Acting Official</span>
      <span className="text-muted-foreground/60">· Delta State ·</span>
      <span className="text-muted-foreground/80">
        {unlimited ? 'Full clearance' : `${formatRemaining(remaining)} left`}
      </span>
    </span>
  )
}
