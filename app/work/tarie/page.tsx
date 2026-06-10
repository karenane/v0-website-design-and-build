'use client'

import React from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function TarieWorkPageFallback() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] dark:bg-[#121212] justify-center items-center">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Tarié Case Study</h1>
        <p className="text-neutral-500 mt-2">Redirecting or rendering layout structure.</p>
      </main>
      <SiteFooter />
    </div>
  )
}