import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { TarieHero } from "@/components/tarie-hero"
import { CaseStudyBody } from "@/components/tarie-body"
import { TariePageContent } from "@/components/tarie-page-content"

export default function TarieWorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] dark:bg-[#121212]">
      <SiteHeader />
      <TarieHero />
      <CaseStudyBody>
        <TariePageContent />
      </CaseStudyBody>
      <SiteFooter />
    </div>
  )
}