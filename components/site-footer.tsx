import Link from 'next/link'
import { SocialIcon } from '@/components/social-icon'
import { contactEmail, socialLinks, navLinks } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 lg:px-10 lg:pt-28">
        {/* Get in touch */}
        <div className="flex flex-col items-center text-center">
          <p className="font-heading text-sm font-medium tracking-tight text-foreground">
            Get in Touch!
          </p>
          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background"
              >
                <SocialIcon name={social.icon} className="size-5" />
              </a>
            ))}
          </div>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-6 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {contactEmail}
          </a>
        </div>

        {/* Oversized wordmark */}
        <div className="mt-16 border-t border-border pt-12">
          <p className="text-balance text-center font-heading text-[14vw] font-bold leading-none tracking-tight text-foreground/90 sm:text-[12vw] lg:text-[9rem]">
            Karenane E. Iyakoregha
          </p>
        </div>

        {/* Bottom row */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Karen Iyakoregha. Building for Africa.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
