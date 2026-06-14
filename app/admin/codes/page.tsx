import type { Metadata } from 'next'
import { AdminDashboard } from '@/components/admin-dashboard'

// Not linked anywhere public, and kept out of search indexes for good measure.
export const metadata: Metadata = {
  title: 'Access codes · Admin',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default function AdminCodesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AdminDashboard />
    </main>
  )
}
