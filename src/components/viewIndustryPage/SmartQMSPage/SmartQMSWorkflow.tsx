import React from 'react'
import {
  Workflow,
  Sliders,
  ClipboardCheck,
  FileWarning,
  BarChart3,
  Wrench,
  RefreshCw,
  ArrowRight,
  ArrowDown,
} from 'lucide-react'

export default function SmartQMSWorkflow() {
  const row1Steps = [
    {
      step: '01',
      title: 'Define Quality Standards & Inspection Requirements',
      desc: 'Establish inspection criteria, quality standards, defect classifications, and acceptance requirements for products and manufacturing processes.',
      icon: Sliders,
      themeColor: '#087bc1',
    },
    {
      step: '02',
      title: 'Conduct Quality Inspections',
      desc: 'Perform incoming material, inline, end-line, and Quality Assurance Inspection (QAI) activities according to defined inspection requirements.',
      icon: ClipboardCheck,
      themeColor: '#0284c7',
    },
    {
      step: '03',
      title: 'Record Inspection Results & Defects',
      desc: 'Capture inspection findings, record defects, classify quality issues, and maintain digital inspection records.',
      icon: FileWarning,
      themeColor: '#d97706',
    },
  ]

  const row2Steps = [
    {
      step: '04',
      title: 'Monitor Quality Performance',
      desc: 'Review inspection results, defect levels, rejection rates, and quality trends through real-time dashboards and reports.',
      icon: BarChart3,
      themeColor: '#6366f1',
    },
    {
      step: '05',
      title: 'Manage Corrective Actions',
      desc: 'Assign responsibility for identified quality issues, monitor corrective actions, and follow up on resolution progress.',
      icon: Wrench,
      themeColor: '#087bc1',
    },
    {
      step: '06',
      title: 'Analyze & Improve Quality Performance',
      desc: 'Evaluate quality results, identify recurring issues, and use performance insights to support continuous improvement across manufacturing operations.',
      icon: RefreshCw,
      themeColor: '#059669',
    },
  ]

  const allSteps = [...row1Steps, ...row2Steps]

  return (
    <section id="workflow" className="w-full bg-slate-50/60 py-20 sm:py-24 lg:py-28 relative overflow-hidden border-b border-slate-200/80">
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] sm:w-[1300px] h-[460px] bg-gradient-to-r from-sky-100/45 via-blue-50/50 to-emerald-50/40 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 rounded-full border border-lnt-blue/30 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-lnt-blue shadow-2xs mb-4">
            <Workflow size={13} className="text-lnt-blue" />
            <span>Quality Workflow</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-title font-heading tracking-tight leading-tight">
            How FXPRO <span className="text-lnt-blue">Smart QMS Works</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-body font-normal leading-relaxed">
            FXPRO Smart QMS connects quality inspection activities, defect monitoring, corrective actions, and management reporting through a structured quality management workflow.
          </p>
        </div>

        {/* =====================================================================
            DESKTOP VIEW (>= lg): 2 HÀNG 3 CỘT CÓ MŨI TÊN CHỈ HƯỚNG LUỒNG 01 -> 06
        ===================================================================== */}
        <div className="hidden lg:block space-y-6">
          {/* Hàng 1: Step 01 -> Step 02 -> Step 03 */}
          <div className="grid grid-cols-3 gap-8 items-stretch">
            {row1Steps.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-white border border-slate-200/90 p-7 shadow-xs hover:border-lnt-blue hover:shadow-md transition-all duration-300 flex flex-col justify-start group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-lnt-blue bg-sky-50 border border-sky-100 px-2.5 py-1 rounded-md">
                      Step {item.step}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ color: item.themeColor }}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-lnt-navy font-heading tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-body font-normal leading-relaxed">
                    {item.desc}
                  </p>

                  {idx < row1Steps.length - 1 && (
                    <div className="absolute -right-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 text-lnt-blue flex items-center justify-center shadow-xs z-10">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Mũi tên chuyển tầng từ Hàng 1 xuống Hàng 2 */}
          <div className="flex items-center justify-center relative py-2">
            <div className="w-full border-t border-dashed border-slate-300 absolute" />
            <div className="relative px-4 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600 shadow-2xs flex items-center gap-2">
              <span>Performance Monitoring &amp; Corrective Action Flow</span>
              <ArrowDown size={14} className="text-lnt-blue" />
            </div>
          </div>

          {/* Hàng 2: Step 04 -> Step 05 -> Step 06 */}
          <div className="grid grid-cols-3 gap-8 items-stretch">
            {row2Steps.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-white border border-slate-200/90 p-7 shadow-xs hover:border-lnt-blue hover:shadow-md transition-all duration-300 flex flex-col justify-start group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-lnt-blue bg-sky-50 border border-sky-100 px-2.5 py-1 rounded-md">
                      Step {item.step}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ color: item.themeColor }}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-lnt-navy font-heading tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-body font-normal leading-relaxed">
                    {item.desc}
                  </p>

                  {idx < row2Steps.length - 1 && (
                    <div className="absolute -right-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 text-lnt-blue flex items-center justify-center shadow-xs z-10">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* =====================================================================
            MOBILE & TABLET VIEW (< lg): LUỒNG DỌC RÕ RÀNG
        ===================================================================== */}
        <div className="lg:hidden space-y-4">
          {allSteps.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={item.step} className="space-y-4">
                <div className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-lnt-blue bg-sky-50 border border-sky-100 px-2.5 py-0.5 rounded-md">
                      Step {item.step}
                    </span>
                    <div
                      className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center"
                      style={{ color: item.themeColor }}
                    >
                      <Icon size={18} />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-lnt-navy font-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-body leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {idx < allSteps.length - 1 && (
                  <div className="flex justify-center text-slate-400">
                    <ArrowDown size={18} />
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
