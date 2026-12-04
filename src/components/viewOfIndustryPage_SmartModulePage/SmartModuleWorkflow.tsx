import React from 'react'
import {
  FileText,
  Layers,
  CheckCircle2,
  Zap,
  Activity,
  BarChart3,
} from 'lucide-react'
import WorkflowCarouselTemplate, {
  type WorkflowCarouselStep,
} from '../common/WorkflowCarouselTemplate'

export default function SmartModuleWorkflow() {
  // TODO: Chỉnh sửa các bước quy trình phù hợp với phân hệ mới
  const workflowSteps: WorkflowCarouselStep[] = [
    {
      id: '01',
      stepNumber: 1,
      phase: 'STEP 01',
      title: 'Data Capture & Input',
      desc: 'Collect and validate operational inputs from ERP records or connected floor stations.',
      icon: FileText,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
    },
    {
      id: '02',
      stepNumber: 2,
      phase: 'STEP 02',
      title: 'Classification & Rules',
      desc: 'Organize records automatically by style, priority, department, and business rules.',
      icon: Layers,
      themeColor: '#0284c7',
      badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      lightBg: 'bg-cyan-500/10',
    },
    {
      id: '03',
      stepNumber: 3,
      phase: 'STEP 03',
      title: 'Validation & Approval',
      desc: 'Route tasks and exceptions to designated owners for rapid digital sign-off.',
      icon: CheckCircle2,
      themeColor: '#6366f1',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      lightBg: 'bg-indigo-500/10',
    },
    {
      id: '04',
      stepNumber: 4,
      phase: 'STEP 04',
      title: 'Automated Execution',
      desc: 'Trigger synchronized ERP updates, alerts, and downstream action checklists.',
      icon: Zap,
      themeColor: '#d97706',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      lightBg: 'bg-amber-500/10',
    },
    {
      id: '05',
      stepNumber: 5,
      phase: 'STEP 05',
      title: 'Live Monitoring',
      desc: 'Track real-time completion progress, SLA status, and bottleneck alerts.',
      icon: Activity,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
      loopNote: 'Feedback loops continuously to Step 04',
    },
    {
      id: '06',
      stepNumber: 6,
      phase: 'STEP 06',
      title: 'Reporting & Insights',
      desc: 'Review executive summaries and historical audit trails for continuous optimization.',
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
          How <span className="text-lnt-blue">Smart Module</span> Works
        </>
      }
      description="TODO: Cập nhật mô tả ngắn gọn cho luồng vận hành của phân hệ mới."
      steps={workflowSteps}
      footerLoopTitle="Continuous Operational Feedback Loop"
      footerLoopFrom="Step 05 Monitoring"
      footerLoopTo="Step 04 Execution"
    />
  )
}
