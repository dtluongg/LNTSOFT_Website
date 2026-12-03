import Contact from '@/components/viewOfHomePage/Contact'
import { ApparelSection, FinTechSection, IndustryCTA, IndustryHero, ManufacturingSection } from '@/components/viewOfIndustryPage'
import { scrollToSection } from '@/utils/smoothScroll'
import React, { useEffect } from 'react'

export interface IndustryPageProps {
  initialTargetId?: string
}

export default function IndustryPage({ initialTargetId }: IndustryPageProps) {
  useEffect(() => {
    if (initialTargetId && initialTargetId !== 'industry' && initialTargetId !== 'industries') {
      const timer = setTimeout(() => {
        scrollToSection(initialTargetId, 90)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [initialTargetId])

  const handleSelectIndustry = (id: string) => {
    scrollToSection(id, 90)
  }

  return (
    <div>
      <IndustryHero onSelectIndustry={handleSelectIndustry} />
      <ManufacturingSection />
      <ApparelSection />
      <FinTechSection />
      <IndustryCTA />
      <Contact />
    </div>
  )
  
}