import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CarfyHero } from '@/components/carfy-hero'
import { CaseStudyBody } from '@/components/tarie-body'
import { CarfyPageContent, carfySections } from '@/components/carfy-page-content'

export default function CarfyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* SiteHeader hides itself on /work/* sub-pages via its pathname guard */}
      <SiteHeader />
      <CarfyHero />
      {/* CaseStudyBody renders the floating bottom section nav + scroll-spy */}
      <CaseStudyBody sections={carfySections}>
        <CarfyPageContent />
      </CaseStudyBody>
      <SiteFooter />
    </div>
  )
}
