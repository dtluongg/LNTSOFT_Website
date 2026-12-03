import React, { useEffect } from 'react'
import ApparelSuiteNav from '../common/ApparelSuiteNav'
import SmartQMSIntroduce from './SmartQMSIntroduce'
import SmartQMSCapabilities from './SmartQMSCapabilities'
import SmartQMSWorkflow from './SmartQMSWorkflow'
import SmartQMSBenefits from './SmartQMSBenefits'
import SmartQMSFinal from './SmartQMSFinal'

interface SmartQMSPageProps {
  onBack?: () => void
  onNavigate?: (page: any, targetId?: string) => void
}

export default function SmartQMSPage({ onBack, onNavigate }: SmartQMSPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* =========================================================================
          SUITE NAVIGATOR: BREADCRUMB PHÂN CẤP + 6 PILLS CHUYỂN TRANG TỨC THÌ
          Home > Industry Solutions > Apparel ERP & MES Solution
      ========================================================================= */}
      <ApparelSuiteNav currentSuite="smart-qms" onBack={onBack} onNavigate={onNavigate} />

      {/* =========================================================================
          PHẦN 1: HERO / INTRODUCE (Áp dụng chung khung Template chuẩn)
      ========================================================================= */}
      <SmartQMSIntroduce />

      {/* =========================================================================
          PHẦN 2: CAPABILITIES (4 Năng lực Kiểm soát Chất lượng Chuyên sâu)
      ========================================================================= */}
      <SmartQMSCapabilities />

      {/* =========================================================================
          PHẦN 3: WORKFLOW (Quy trình Kiểm soát Chất lượng Khép kín 5 Bước)
      ========================================================================= */}
      <SmartQMSWorkflow />

      {/* =========================================================================
          PHẦN 4: KEY BUSINESS BENEFITS (6 Lợi ích Chiến lược về Chất lượng)
      ========================================================================= */}
      <SmartQMSBenefits />

      {/* =========================================================================
          PHẦN 5: FINAL CTA & CONVERSION (The Executive Aurora Portal)
      ========================================================================= */}
      <SmartQMSFinal />
    </div>
  )
}
