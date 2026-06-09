import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SocialIcon } from '@/components/social-icon'
import { contactEmail, socialLinks } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact — Karen Iyakoregha',
  description:
    'Get in touch with Karen Iyakoregha — open to product, strategy, and design roles, speaking invitations, and conversations about building for Africa.',
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Contact
            </p>
            <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Let&apos;s build something that matters.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Open to product, strategy, and design roles, speaking
              invitations, and conversations about governance, civic
              technology, and building for Africa.
            </p>

            <a
              href={`mailto:${contactEmail}`}
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {contactEmail}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </section>

        <section className="bg-secondary/40">
          <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Find me online
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                      <SocialIcon name={social.icon} className="size-5" />
                    </span>
                    <div>
                      <p className="font-heading text-base font-semibold tracking-tight text-foreground">
                        {social.label}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
