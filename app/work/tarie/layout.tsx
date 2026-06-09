import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tarié — Karen Iyakoregha',
  description:
    "Tarié Governance Intelligence — Africa's first citizen-government digital system, powered by AI. A two-sided platform pairing a citizen app with a government intelligence dashboard.",
}

export default function TarieLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
