import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CarFY AI — Karen Iyakoregha',
  description:
    'CarFY AI — an AI-powered agent for streamlining car discovery in Car-as-a-Service platforms. A self-initiated AI experiment spanning conversation design, conversational AI, UX research, and design.',
}

export default function CarfyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
