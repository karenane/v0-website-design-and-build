import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-12 md:flex-row md:items-center lg:px-10">
        <div>
          <p className="font-heading text-lg font-semibold tracking-tight text-foreground">
            Karen Iyakoregha
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Product, strategy & design · Building for Africa.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <Link
            href="/work"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Work
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <a
            href="mailto:hello@kareniyakoregha.com"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Karen Iyakoregha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
