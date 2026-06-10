'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function TarieRedirect() {
  const router = useRouter()
  useEffect(() => {
    router.replace('/work/tarie')
  }, [router])

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#121212] flex items-center justify-center text-sm text-neutral-400">
      Loading case study...
    </div>
  )
}