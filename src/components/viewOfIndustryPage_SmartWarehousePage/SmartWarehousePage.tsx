import React, { useEffect } from 'react'
import ApparelSuiteNav from '../common/ApparelSuiteNav'
import SmartWarehouseIntroduce from './SmartWarehouseIntroduce'
import SmartWarehouseCapabilities from './SmartWarehouseCapabilities'
import SmartWarehouseWorkflow from './SmartWarehouseWorkflow'
import SmartWarehouseBenefits from './SmartWarehouseBenefits'
import SmartWarehouseFinal from './SmartWarehouseFinal'

interface SmartWarehousePageProps {
  onBack?: () => void
  onNavigate?: (page: any, targetId?: string) => void
}

export default function SmartWarehousePage({ onBack, onNavigate }: SmartWarehousePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Tầng 1: Suite Navigator */}
      <ApparelSuiteNav currentSuite="smart-warehouse" onBack={onBack} onNavigate={onNavigate} />

      {/* Tầng 2: Hero / Introduce */}
      <SmartWarehouseIntroduce />

      {/* Tầng 3: Capabilities (6-6 so le) */}
      <SmartWarehouseCapabilities />

      {/* Tầng 4: Workflow */}
      <SmartWarehouseWorkflow />

      {/* Tầng 5: Key Business Benefits */}
      <SmartWarehouseBenefits />

      {/* Tầng 6: Final CTA */}
      <SmartWarehouseFinal />
    </div>
  )
}
