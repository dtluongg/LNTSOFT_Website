import React, { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

export interface WorkflowCarouselStep {
  id: string
  stepNumber: number
  phase: string
  title: string
  desc: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  themeColor: string
  badgeBg: string
  lightBg: string
  loopNote?: string
}

export interface WorkflowCarouselTemplateProps {
  badgeLabel?: string
  badgeIcon?: React.ComponentType<{ size?: number; className?: string }>
  heading: React.ReactNode
  description?: string
  steps: WorkflowCarouselStep[]
  footerLoopBadge?: string
  footerLoopTitle: string
  footerLoopFrom: string
  footerLoopTo: string
}

/**
 * Interactive stepper + center-stage circular workflow carousel aligned with SmartFactoryWorkflow.
 */
export default function WorkflowCarouselTemplate({
  heading,
  description,
  steps,
  footerLoopBadge = 'Closed-Loop Continuous Flow',
  footerLoopTitle,
  footerLoopFrom,
  footerLoopTo,
}: WorkflowCarouselTemplateProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const totalSteps = steps.length

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSteps) % totalSteps)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSteps)
  }

  const getPositionClass = (index: number) => {
    let diff = index - activeIndex
    const half = totalSteps / 2
    if (diff > half) diff -= totalSteps
    if (diff < -half) diff += totalSteps

    if (diff === 0) {
      return {
        style: 'translate-x-0 scale-100 opacity-100 z-30 shadow-2xl pointer-events-auto',
        isCenter: true,
        diff,
      }
    }
    if (diff === -1) {
      return {
        style:
          '-translate-x-[55%] sm:-translate-x-[68%] lg:-translate-x-[75%] scale-[0.88] opacity-50 sm:opacity-75 z-20 cursor-pointer hover:opacity-90',
        isCenter: false,
        diff,
      }
    }
    if (diff === 1) {
      return {
        style:
          'translate-x-[55%] sm:translate-x-[68%] lg:translate-x-[75%] scale-[0.88] opacity-50 sm:opacity-75 z-20 cursor-pointer hover:opacity-90',
        isCenter: false,
        diff,
      }
    }
    if (diff === -2) {
      return {
        style:
          '-translate-x-[95%] sm:-translate-x-[115%] scale-[0.75] opacity-0 sm:opacity-30 z-10 pointer-events-none',
        isCenter: false,
        diff,
      }
    }
    if (diff === 2) {
      return {
        style:
          'translate-x-[95%] sm:translate-x-[115%] scale-[0.75] opacity-0 sm:opacity-30 z-10 pointer-events-none',
        isCenter: false,
        diff,
      }
    }
    return {
      style: 'scale-[0.7] opacity-0 z-0 pointer-events-none',
      isCenter: false,
      diff,
    }
  }

  return (
    <section id="workflow" className="section-padding w-full bg-surface relative overflow-hidden">
      {/* Ambient aura glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full bg-gradient-to-b from-lnt-cyan/15 via-lnt-blue/10 to-transparent blur-[140px] -z-10" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[350px] rounded-full bg-emerald-50/30 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="heading-section">{heading}</h2>

          {description && <p className="text-lead mt-4">{description}</p>}
        </div>

        {/* Stepper navigation bar */}
        <div className="max-w-5xl mx-auto mb-10 px-2 sm:px-4">
          <div
            className={`grid gap-1.5 sm:gap-2.5 bg-background/90 p-2 sm:p-2.5 rounded-2xl border border-slate-200/90 shadow-sm backdrop-blur-xs ${
              totalSteps === 6 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-5'
            }`}
          >
            {steps.map((node, idx) => {
              const isActive = idx === activeIndex
              const NodeIcon = node.icon

              return (
                <button
                  key={node.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-1.5 sm:px-2.5 rounded-xl transition-all duration-300 text-left cursor-pointer ${
                    isActive
                      ? 'bg-lnt-blue text-white shadow-md shadow-lnt-blue/20 scale-[1.02]'
                      : 'text-body hover:text-lnt-blue hover:bg-surface'
                  }`}
                >
                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isActive ? 'bg-white/20 text-white' : 'bg-surface text-body-muted'
                    }`}
                  >
                    <NodeIcon size={14} />
                  </div>
                  <div className="text-center sm:text-left min-w-0">
                    <div className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold opacity-90 truncate tabular-nums">
                      Step {node.id}
                    </div>
                    <div className="hidden md:block text-[11px] font-bold truncate max-w-[96px]">
                      {node.phase}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Center-stage carousel */}
        <div className="relative max-w-5xl mx-auto flex items-center justify-center min-h-[420px] sm:min-h-[400px] my-4 select-none">
          <button
            onClick={handlePrev}
            aria-label="Previous step"
            className="absolute left-2 sm:left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-background/95 hover:bg-background text-body hover:text-lnt-blue border border-slate-200/90 shadow-xl shadow-slate-300/40 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group focus:outline-hidden cursor-pointer"
          >
            <ChevronLeft size={24} className="stroke-[2.5] transition-transform duration-200 group-hover:-translate-x-0.5" />
          </button>

          <div className="relative w-full h-[380px] sm:h-[350px] flex items-center justify-center overflow-hidden py-4">
            {steps.map((item, idx) => {
              const { style, isCenter, diff } = getPositionClass(idx)
              const Icon = item.icon

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (!isCenter) {
                      if (diff === -1) handlePrev()
                      if (diff === 1) handleNext()
                    }
                  }}
                  className={`absolute w-[86%] sm:w-[500px] lg:w-[560px] rounded-3xl bg-background border transition-all duration-500 ease-out flex flex-col justify-between p-6 sm:p-8 ${style} ${
                    isCenter
                      ? 'border-lnt-blue/40 shadow-[0_20px_50px_rgba(8,123,193,0.12)] ring-4 ring-lnt-blue/10'
                      : 'border-slate-200/80 shadow-md'
                  }`}
                  style={{ transformOrigin: 'center center' }}
                >
                  <div
                    className="absolute top-0 left-8 right-8 h-1 rounded-b-full transition-opacity"
                    style={{
                      backgroundColor: item.themeColor,
                      opacity: isCenter ? 1 : 0.4,
                    }}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-300 ${item.lightBg}`}
                        style={{ color: item.themeColor }}
                      >
                        <Icon size={26} className="stroke-[2.2]" />
                      </div>
                      <div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase border tabular-nums ${item.badgeBg}`}
                        >
                          Step {item.id} &bull; {item.phase}
                        </span>
                        <div className="text-xs text-body-muted mt-0.5 tabular-nums">
                          Stage {item.stepNumber} of {totalSteps}
                        </div>
                      </div>
                    </div>

                    {isCenter && (
                      <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-lnt-blue/5 border border-lnt-blue/20 text-lnt-blue text-[11px] font-semibold">
                        <Sparkles size={12} />
                        Active View
                      </span>
                    )}
                  </div>

                  <div className="my-auto py-3">
                    <h3 className="heading-card mb-3">{item.title}</h3>
                    <p className="text-xs sm:text-[13.5px] text-body leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    {item.loopNote ? (
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/80">
                        <RotateCcw size={13} className="text-emerald-600" />
                        <span>{item.loopNote}</span>
                      </div>
                    ) : item.stepNumber < totalSteps ? (
                      <div className="flex items-center gap-1.5 text-body-muted font-medium tabular-nums">
                        <span>Next:</span>
                        <span className="font-semibold text-lnt-navy">Step 0{item.stepNumber + 1}</span>
                        <ArrowRight size={13} className="text-body-muted" />
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/80">
                        <RotateCcw size={13} className="text-emerald-600" />
                        <span>Loops back to Step 01</span>
                      </div>
                    )}

                    <div className="text-[11px] text-body-muted tabular-nums">
                      Step {item.stepNumber}/{totalSteps}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next step"
            className="absolute right-2 sm:right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-background/95 hover:bg-background text-body hover:text-lnt-blue border border-slate-200/90 shadow-xl shadow-slate-300/40 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group focus:outline-hidden cursor-pointer"
          >
            <ChevronRight size={24} className="stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2 mt-2 mb-8">
          {steps.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setActiveIndex(dotIdx)}
              aria-label={`Jump to step ${dotIdx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                dotIdx === activeIndex ? 'w-8 bg-lnt-blue shadow-xs' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        {/* Closed-loop continuous flow banner */}
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-2xl bg-gradient-to-r from-lnt-blue/5 via-background to-emerald-50/70 border border-lnt-blue/20 p-4 sm:p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-background border border-lnt-blue/20 flex items-center justify-center text-lnt-blue shrink-0 shadow-2xs">
                  <RotateCcw size={18} className="animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-lnt-blue">
                    {footerLoopBadge}
                  </div>
                  <div className="text-sm font-bold text-lnt-navy">{footerLoopTitle}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-body bg-background/90 px-3 py-1.5 rounded-xl border border-slate-200/70 tabular-nums">
                <span className="font-semibold text-emerald-700">{footerLoopFrom}</span>
                <ArrowRight size={13} className="text-body-muted" />
                <span className="font-semibold text-lnt-blue">{footerLoopTo}</span>
                <CheckCircle2 size={14} className="text-emerald-600 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
