import React from 'react'
import {
  Layers,
  Workflow,
  Zap,
  ShieldCheck,
} from 'lucide-react'
import IndustryHeroTemplate from '../common/IndustryHeroTemplate'
// TODO: Thay bằng banner riêng của phân hệ mới khi có ảnh chính thức
import defaultBanner from '@/assets/components/industryPage/Apparel_ERP_Industries.png'

export interface SmartModuleIntroduceProps {
  bgImage?: string
}

export default function SmartModuleIntroduce({
  bgImage = defaultBanner,
}: SmartModuleIntroduceProps) {
  // TODO: Chỉnh sửa 4 tính năng nổi bật theo nội dung thực tế
  const moduleFeatures = [
    {
      titleTop: 'Centralized',
      titleBottom: 'Control',
      desc: 'Unify operational workflows and master records inside one real-time workspace.',
      icon: Layers,
    },
    {
      titleTop: 'Automated',
      titleBottom: 'Workflow',
      desc: 'Streamline routine approvals, task routing, and exception notifications.',
      icon: Workflow,
    },
    {
      titleTop: 'Real-Time',
      titleBottom: 'Visibility',
      desc: 'Monitor execution progress and live status metrics across departments.',
      icon: Zap,
    },
    {
      titleTop: 'Seamless ERP',
      titleBottom: 'Integration',
      desc: 'Connect directly with FXPRO Apparel ERP, MES, and quality modules.',
      icon: ShieldCheck,
    },
  ]

  return (
    <IndustryHeroTemplate
      titleLine2="Smart Module"
      titleLine2Color="var(--color-lnt-blue)"
      tagline="Specialized Apparel Operations & Intelligent Execution"
      description="TODO: Cập nhật đoạn mô tả tổng quan giới thiệu giải pháp mới tại đây. Khung bố cục đã đồng bộ sẵn theo chuẩn thiết kế chung của FXPRO Suite."
      features={moduleFeatures}
      primaryCtaText="Explore Capabilities"
      primaryCtaLink="#capabilities"
      secondaryCtaText="Request a Demo"
      secondaryCtaLink="/#contact"
      bgImage={bgImage}
      bgImageAlt="FXPRO Smart Module Solution"
    />
  )
}
