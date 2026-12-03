import React from 'react'
import {
  Sliders,
  ClipboardCheck,
  FileWarning,
  BarChart3,
  Wrench,
  RefreshCw,
} from 'lucide-react'
import WorkflowCarouselTemplate, {
  type WorkflowCarouselStep,
} from '../common/WorkflowCarouselTemplate'

export default function SmartQMSWorkflow() {
  const workflowSteps: WorkflowCarouselStep[] = [
    {
      id: '01',
      stepNumber: 1,
      phase: 'STANDARDS',
      title: 'Define Quality Standards & Inspection Requirements',
      desc: 'Establish inspection criteria, quality standards, defect classifications, and acceptance requirements for products and manufacturing processes.',
      icon: Sliders,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
    },
    {
      id: '02',
      stepNumber: 2,
      phase: 'INSPECTION',
      title: 'Conduct Quality Inspections',
      desc: 'Perform incoming material, inline, end-line, and Quality Assurance Inspection (QAI) activities according to defined inspection requirements.',
      icon: ClipboardCheck,
      themeColor: '#0284c7',
      badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      lightBg: 'bg-cyan-500/10',
    },
    {
      id: '03',
      stepNumber: 3,
      phase: 'DEFECT LOGGING',
      title: 'Record Inspection Results & Defects',
      desc: 'Capture inspection findings, record defects, classify quality issues, and maintain digital inspection records.',
      icon: FileWarning,
      themeColor: '#d97706',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      lightBg: 'bg-amber-500/10',
    },
    {
      id: '04',
      stepNumber: 4,
      phase: 'PERFORMANCE',
      title: 'Monitor Quality Performance',
      desc: 'Review inspection results, defect levels, rejection rates, and quality trends through real-time dashboards and reports.',
      icon: BarChart3,
      themeColor: '#6366f1',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      lightBg: 'bg-indigo-500/10',
    },
    {
      id: '05',
      stepNumber: 5,
      phase: 'RESOLUTION',
      title: 'Manage Corrective Actions',
      desc: 'Assign responsibility for identified quality issues, monitor corrective actions, and follow up on resolution progress.',
      icon: Wrench,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
    },
    {
      id: '06',
      stepNumber: 6,
      phase: 'IMPROVEMENT',
      title: 'Analyze & Improve Quality Performance',
      desc: 'Evaluate quality results, identify recurring issues, and use performance insights to support continuous improvement across manufacturing operations.',
      icon: RefreshCw,
      themeColor: '#059669',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      lightBg: 'bg-emerald-500/10',
    },
  ]

  return (
    <WorkflowCarouselTemplate
      heading={
        <>
          How FXPRO <span className="text-lnt-blue">Smart QMS Works</span>
        </>
      }
      description="FXPRO Smart QMS connects quality inspection activities, defect monitoring, corrective actions, and management reporting through a structured quality management workflow."
      steps={workflowSteps}
      footerLoopTitle="Performance Monitoring & Continuous Quality Improvement"
      footerLoopFrom="Step 06 Review"
      footerLoopTo="Step 01 Standards"
    />
  )
}
