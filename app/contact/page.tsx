import type { Metadata } from 'next'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SocialIcon } from '@/components/social-icon'
import { ContactForm } from '@/components/contact-form'
import { socialLinks } from '@/lib/site-data'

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
        <section>
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            {/* Hero */}
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Connect
            </p>
            <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Let&apos;s talk.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Open to product, strategy, and design roles, speaking
              invitations, and conversations about governance, civic
              technology, and building for Africa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">
                <span className="size-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                Available for new opportunities
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4" />
                Based in Nigeria. Working globally.
              </span>
            </div>

            {/* Form + socials */}
            <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
              <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  Send a message
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  No public email here — fill this out and it lands directly
                  in my inbox.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  Find me on
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Expanding my social media presence.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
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
                      <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
