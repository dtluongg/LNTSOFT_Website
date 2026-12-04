import React from 'react'
import {
  PackagePlus,
  MapPin,
  ArrowLeftRight,
  Smartphone,
  Activity,
  BarChart3,
} from 'lucide-react'
import WorkflowCarouselTemplate, {
  type WorkflowCarouselStep,
} from '../common/WorkflowCarouselTemplate'

export default function SmartWarehouseWorkflow() {
  const workflowSteps: WorkflowCarouselStep[] = [
    {
      id: '01',
      stepNumber: 1,
      phase: 'RECEIVING',
      title: 'Goods Receiving & Identification',
      desc: 'Receive incoming materials and finished goods, verify quantities, and identify inventory with barcode or QR code.',
      icon: PackagePlus,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
    },
    {
      id: '02',
      stepNumber: 2,
      phase: 'PUT-AWAY',
      title: 'Put-Away & Storage Validation',
      desc: 'Identify suitable storage locations, validate available storage capacity, and guide warehouse operators to store inventory in the correct locations.',
      icon: MapPin,
      themeColor: '#0284c7',
      badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      lightBg: 'bg-cyan-500/10',
    },
    {
      id: '03',
      stepNumber: 3,
      phase: 'MOVEMENT',
      title: 'Inventory Movement & Transfer',
      desc: 'Manage stock movements, warehouse transfers, and location changes with real-time transaction updates and traceability.',
      icon: ArrowLeftRight,
      themeColor: '#6366f1',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      lightBg: 'bg-indigo-500/10',
    },
    {
      id: '04',
      stepNumber: 4,
      phase: 'DISPATCH',
      title: 'Picking, Issuing & Dispatch',
      desc: 'Process material picking, production issuing, order fulfilment, and finished goods dispatch accurately through mobile devices.',
      icon: Smartphone,
      themeColor: '#d97706',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      lightBg: 'bg-amber-500/10',
    },
    {
      id: '05',
      stepNumber: 5,
      phase: 'MONITORING',
      title: 'Real-Time Inventory Monitoring',
      desc: 'Monitor stock balances, lot-wise inventory, storage locations, and transaction histories across multiple warehouses.',
      icon: Activity,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
      loopNote: 'Real-time transactions feed continuously into inventory monitoring',
    },
    {
      id: '06',
      stepNumber: 6,
      phase: 'REPORTING',
      title: 'Inventory Reporting & Analysis',
      desc: 'Generate inventory reports and analyse warehouse activities, stock movements, and inventory performance to support operational decisions.',
      icon: BarChart3,
      themeColor: '#059669',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      lightBg: 'bg-emerald-500/10',
    },
  ]

  return (
    <WorkflowCarouselTemplate
      heading={
        <>
          How <span className="text-lnt-blue">Smart Warehouse</span> Works
        </>
      }
      description="FXPRO Smart Warehouse Management digitizes and controls warehouse activities through a connected, real-time workflow."
      steps={workflowSteps}
      footerLoopTitle="Connected Warehouse Operations Loop"
      footerLoopFrom="Step 05 Real-Time Monitoring"
      footerLoopTo="Step 02–04 Storage & Dispatch"
    />
  )
}
