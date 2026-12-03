import React from 'react'
import {
  ClipboardList,
  FileText,
  Layers,
  Users2,
} from 'lucide-react'
import IndustryHeroTemplate from '../common/IndustryHeroTemplate'
import banner from '@/assets/components/industryPage/Worknote/banner.png'

export interface WorkNoteIntroduceProps {
  bgImage?: string
}

export default function WorkNoteIntroduce({
  bgImage = banner
}: WorkNoteIntroduceProps) {
  // 4 Tính năng cốt lõi được cô đọng trực tiếp từ Key Features của FXPRO WorkNote
  const workNoteFeatures = [
    {
      titleTop: 'Tasks & Notes',
      titleBottom: 'Tracking',
      desc: 'Record, organize, and track tasks and comments directly against relevant Sales Orders.',
      icon: ClipboardList,
    },
    {
      titleTop: 'Document',
      titleBottom: 'Management',
      desc: 'Maintain related documents and supporting files in one centralized location for easy reference.',
      icon: FileText,
    },
    {
      titleTop: 'Structured',
      titleBottom: 'Categories',
      desc: 'Classify notes and tasks into predefined categories for quick filtering and status control.',
      icon: Layers,
    },
    {
      titleTop: 'Private & Shared',
      titleBottom: 'Collaboration',
      desc: 'Control note privacy and collaborate seamlessly with cross-functional team members.',
      icon: Users2,
    },
  ]

  return (
    <IndustryHeroTemplate
      titleLine2="WorkNote"
      titleLine2Color="var(--color-lnt-blue)"
      tagline="Digital Note & Task Management for Sales Order Execution"
      description="FXPRO WorkNote is a centralized digital note and task management platform for Sales Orders. It empowers teams to record, organize, assign, and track critical order activities, comments, and supporting documents with structured categorization, status tracking, and reminders for timely execution."
      features={workNoteFeatures}
      primaryCtaText="Explore Capabilities"
      primaryCtaLink="#capabilities"
      secondaryCtaText="Request a Demo"
      secondaryCtaLink="/#contact"
      bgImage={bgImage}
      bgImageAlt="FXPRO WorkNote Digital Note and Task Management Solution"
      bgStyle="translateX(100px)"
    />
  )
}
