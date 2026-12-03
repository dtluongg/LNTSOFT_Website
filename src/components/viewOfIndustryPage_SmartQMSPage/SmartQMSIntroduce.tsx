import React from 'react'
import {
  ShieldCheck,
  AlertTriangle,
  TrendingDown,
  Eye,
} from 'lucide-react'
import IndustryHeroTemplate from '../common/IndustryHeroTemplate'
import smartQMSBanner from '@/assets/components/industryPage/Smart_QMS/banner.png'

export interface SmartQMSIntroduceProps {
  bgImage?: string
}

export default function SmartQMSIntroduce({
  bgImage = smartQMSBanner,
}: SmartQMSIntroduceProps) {
  // 4 Tính năng cốt lõi theo đúng nội dung của FXPRO Smart QMS
  const qmsFeatures = [
    {
      titleTop: 'Improve',
      titleBottom: 'Product Quality',
      desc: 'Establish consistent quality standards and strengthen quality control throughout manufacturing operations.',
      icon: ShieldCheck,
    },
    {
      titleTop: 'Identify Issues',
      titleBottom: 'Earlier',
      desc: 'Detect recurring defects and potential quality problems at an earlier stage to minimize quality risks.',
      icon: AlertTriangle,
    },
    {
      titleTop: 'Reduce Rework',
      titleBottom: '& Quality Costs',
      desc: 'Minimize defects, production rework, and unnecessary operational costs.',
      icon: TrendingDown,
    },
    {
      titleTop: 'Enhance',
      titleBottom: 'Quality Visibility',
      desc: 'Provide better visibility into quality performance through real-time monitoring, reports, and analytics.',
      icon: Eye,
    },
  ]

  return (
    <IndustryHeroTemplate
      titleLine2="Smart QMS"
      titleLine2Color="var(--color-lnt-blue)"
      tagline="Integrated, End-to-End Quality Management System"
      description="FXPRO Smart QMS is an integrated, end-to-end Quality Management System designed to help apparel manufacturers manage, monitor, and continuously improve product quality throughout their manufacturing operations. Rather than functioning solely as an inspection recording system, FXPRO Smart QMS provides a centralized platform that connects quality inspection, defect identification, corrective action management, and quality performance monitoring."
      features={qmsFeatures}
      primaryCtaText="Explore Capabilities"
      primaryCtaLink="#capabilities"
      secondaryCtaText="Request a Demo"
      secondaryCtaLink="/#contact"
      bgImage={bgImage}
      bgImageAlt="FXPRO Smart QMS Quality Management Dashboard"
      bgStyle="translateX(300px)"
    />
  )
}
