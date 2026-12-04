import React, { useEffect } from 'react'
import ApparelSuiteNav from '../common/ApparelSuiteNav'
import SmartModuleIntroduce from './SmartModuleIntroduce'
import SmartModuleCapabilities from './SmartModuleCapabilities'
import SmartModuleWorkflow from './SmartModuleWorkflow'
import SmartModuleBenefits from './SmartModuleBenefits'
import SmartModuleFinal from './SmartModuleFinal'

interface SmartModulePageProps {
  onBack?: () => void
  onNavigate?: (page: any, targetId?: string) => void
}

export default function SmartModulePage({ onBack, onNavigate }: SmartModulePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Tầng 1: Suite Navigator */}
      <ApparelSuiteNav currentSuite="smart-module" onBack={onBack} onNavigate={onNavigate} />

      {/* Tầng 2: Hero / Introduce */}
      <SmartModuleIntroduce />

      {/* Tầng 3: Capabilities (6-6 so le) */}
      <SmartModuleCapabilities />

      {/* Tầng 4: Workflow */}
      <SmartModuleWorkflow />

      {/* Tầng 5: Key Business Benefits */}
      <SmartModuleBenefits />

      {/* Tầng 6: Final CTA */}
      <SmartModuleFinal />
    </div>
  )
}
