import React from 'react'
import {
  FileText,
  Layers,
  ListTodo,
  BellRing,
  Activity,
  BarChart3,
} from 'lucide-react'
import WorkflowCarouselTemplate, {
  type WorkflowCarouselStep,
} from '../common/WorkflowCarouselTemplate'

export default function WorkNoteWorkflow() {
  const workflowSteps: WorkflowCarouselStep[] = [
    {
      id: '01',
      stepNumber: 1,
      phase: 'CAPTURE',
      title: 'Capture Information',
      desc: 'Record notes, comments, instructions, and supporting documents against Sales Orders.',
      icon: FileText,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
    },
    {
      id: '02',
      stepNumber: 2,
      phase: 'ORGANIZE',
      title: 'Organize & Categorize',
      desc: 'Classify information using predefined categories and manage private or shared access.',
      icon: Layers,
      themeColor: '#0284c7',
      badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      lightBg: 'bg-cyan-500/10',
    },
    {
      id: '03',
      stepNumber: 3,
      phase: 'ASSIGNMENT',
      title: 'Create & Assign Tasks',
      desc: 'Convert comments into actionable tasks and assign responsible users with due dates.',
      icon: ListTodo,
      themeColor: '#6366f1',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      lightBg: 'bg-indigo-500/10',
    },
    {
      id: '04',
      stepNumber: 4,
      phase: 'FOLLOW-UP',
      title: 'Notify & Follow Up',
      desc: 'Generate reminders and email notifications to ensure timely follow-up.',
      icon: BellRing,
      themeColor: '#d97706',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      lightBg: 'bg-amber-500/10',
    },
    {
      id: '05',
      stepNumber: 5,
      phase: 'MONITORING',
      title: 'Monitor Task Progress',
      desc: 'Track Pending, Ongoing, and Completed activities through interactive dashboards.',
      icon: Activity,
      themeColor: 'var(--color-lnt-blue)',
      badgeBg: 'bg-lnt-blue/10 text-lnt-blue border-lnt-blue/25',
      lightBg: 'bg-lnt-blue/10',
      loopNote: 'Pending activities loop back to Step 04',
    },
    {
      id: '06',
      stepNumber: 6,
      phase: 'REVIEW',
      title: 'Report & Review',
      desc: 'Generate status snapshots and reports to improve traceability and management visibility.',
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
          How <span className="text-lnt-blue">WorkNote</span> Works
        </>
      }
      description="A structured 6-step workflow connecting Sales Order notes, task assignment, automated reminders, and real-time progress tracking."
      steps={workflowSteps}
      footerLoopTitle="Task Execution & Monitoring Flow"
      footerLoopFrom="Step 05 Monitoring"
      footerLoopTo="Step 04 Follow-Up"
    />
  )
}
