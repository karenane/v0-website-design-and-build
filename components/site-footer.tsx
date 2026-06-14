import Link from 'next/link'
import { SocialIcon } from '@/components/social-icon'
import { socialLinks } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Top row: name + socials on one end, status on the other */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <p className="font-heading text-base font-semibold tracking-tight text-foreground">
              Karenane E. Iyakoregha
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background"
                >
                  <SocialIcon name={social.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Construction in progress
          </p>
        </div>

        {/* Bottom line */}
        <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">Made with love · 2026</p>
          {/* Discreet entry to the password-protected admin dashboard (/admin/codes). */}
          <Link
            href="/admin/codes"
            className="text-xs text-muted-foreground/50 transition-colors hover:text-foreground"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
