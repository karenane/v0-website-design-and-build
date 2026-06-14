import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TarieHero } from '@/components/tarie-hero'
import { CaseStudyBody } from '@/components/tarie-body'
import { TariePageContent } from '@/components/tarie-page-content'
import { TarieAccessGate } from '@/components/tarie-access-gate'

export default function TariePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* SiteHeader hides itself on /work/* sub-pages via its pathname guard */}
      <SiteHeader />
      {/* Hero stays public; everything below is gated behind an access code. */}
      <TarieHero />
      <TarieAccessGate>
        {/* CaseStudyBody renders the floating bottom section nav + scroll-spy */}
        <CaseStudyBody>
          <TariePageContent />
        </CaseStudyBody>
      </TarieAccessGate>
      <SiteFooter />
    </div>
  )
}
