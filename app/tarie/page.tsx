'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function TarieRedirect() {
  const router = useRouter()
  useEffect(() => {
    router.replace('/work/tarie')
  }, [router])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center text-sm text-muted-foreground">
      Loading case study...
    </div>
  )
}