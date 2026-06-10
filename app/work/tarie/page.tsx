import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { TarieHero } from "@/components/tarie-hero"
import { CaseStudyBody } from "@/components/tarie-body"
import { TariePageContent } from "@/components/tarie-page-content" // Or whatever your main text container component is named
import { TariePipelineFlow } from "@/components/tarie-pipeline"

export default function TarieWorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] dark:bg-[#121212]">
      {/* 1. Header (Will show up without double-nav confusion) */}
      <SiteHeader />
      
      {/* 2. Full-Bleed Top Banner, Title, Description, and Tags */}
      <TarieHero />
      
      {/* 3. Floating Action Menu Shell housing your narrative content */}
      <CaseStudyBody>
        <TariePageContent />
        
        {/* 4. The Sticky Cascading Dashboard Steps */}
        <TariePipelineFlow />
      </CaseStudyBody>

      <SiteFooter />
    </div>
  )
}