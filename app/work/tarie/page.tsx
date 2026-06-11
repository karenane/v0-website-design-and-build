import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TarieHero } from '@/components/tarie-hero'
import { TariePageContent } from '@/components/tarie-page-content'

export default function TariePage() {
  return (
    <>
      {/* SiteHeader hides itself on /work/* sub-pages via its pathname guard */}
      <SiteHeader />
      <main>
        {/* TarieHero renders the back link + sticky section tabs */}
        <TarieHero />
        <TariePageContent />
      </main>
      <SiteFooter />
    </>
  )
}
