import React from 'react'
import {
  Smartphone,
  Target,
  Eye,
  ShieldCheck,
} from 'lucide-react'
import IndustryHeroTemplate from '../common/IndustryHeroTemplate'
// TODO: Thay bằng banner riêng của Smart Warehouse khi có ảnh chính thức
import warehouseBanner from '@/assets/components/industryPage/Smart_Warehouse/banner.png'

export interface SmartWarehouseIntroduceProps {
  bgImage?: string
}

export default function SmartWarehouseIntroduce({
  bgImage = warehouseBanner,
}: SmartWarehouseIntroduceProps) {
  const warehouseFeatures = [
    {
      titleTop: 'Mobile-Enabled',
      titleBottom: 'Execution',
      desc: 'Empower floor operators with handheld & barcode workflows across receiving, picking, and dispatch.',
      icon: Smartphone,
    },
    {
      titleTop: 'Warehouse',
      titleBottom: 'Accuracy',
      desc: 'Validate bin locations, roll barcodes, and stock movements to eliminate manual entry discrepancies.',
      icon: Target,
    },
    {
      titleTop: 'Inventory',
      titleBottom: 'Visibility',
      desc: 'Monitor real-time material and finished goods balances across locations and supply chain stages.',
      icon: Eye,
    },
    {
      titleTop: 'Error',
      titleBottom: 'Minimization',
      desc: 'Prevent mis-picks, shade mix-ups, and fulfillment errors with guided system checks.',
      icon: ShieldCheck,
    },
  ]

  return (
    <IndustryHeroTemplate
      titleLine2="Smart Warehouse"
      titleLine2Color="var(--color-lnt-blue)"
      tagline="Intelligent, Mobile-Enabled Warehouse & Inventory Management"
      description="FXPRO Smart Warehouse Management is an intelligent, mobile-enabled solution designed to improve warehouse accuracy, enhance inventory visibility, and minimize operational errors across the entire supply chain."
      features={warehouseFeatures}
      primaryCtaText="Explore Capabilities"
      primaryCtaLink="#capabilities"
      secondaryCtaText="Request a Demo"
      secondaryCtaLink="/#contact"
      bgImage={bgImage}
      bgImageAlt="FXPRO Smart Warehouse Management Solution"
    />
  )
}
