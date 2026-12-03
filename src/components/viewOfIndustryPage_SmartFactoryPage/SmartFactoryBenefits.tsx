import React, { useState } from 'react'
import {
  Eye,
  TrendingUp,
  SlidersHorizontal,
  CheckCircle2,
  Zap,
  BarChart3,
  Shirt,
} from 'lucide-react'

export default function SmartFactoryBenefits() {
  const [activeNode, setActiveNode] = useState<number | null>(null)

  // 3 Hàng đối xứng kiểu vòng tròn quỹ đạo cho 6 Key Business Benefits
  const rows = [
    {
      left: {
        id: 1,
        num: '01',
        title: 'Improved Production Visibility',
        desc: 'Gain real-time visibility into sewing line output, team performance, production progress, and operational status, enabling better oversight of daily manufacturing activities.',
        icon: Eye,
      },
      right: {
        id: 4,
        num: '04',
        title: 'More Accurate Production Information',
        desc: 'Reduce reliance on manual reporting by capturing production information directly from connected digital workstations, improving data accuracy and timeliness.',
        icon: CheckCircle2,
      },
      gapWidth: 'w-[200px] lg:w-[220px]',
    },
    {
      left: {
        id: 2,
        num: '02',
        title: 'Increase Production Efficiency',
        desc: 'Identify productivity gaps, production bottlenecks, and underperforming teams to improve resource utilization and optimize sewing line performance.',
        icon: TrendingUp,
      },
      right: {
        id: 5,
        num: '05',
        title: 'Faster Operational Response',
        desc: 'Provide supervisors with timely production alerts and performance information, enabling quicker responses to production issues and more effective corrective actions.',
        icon: Zap,
      },
      gapWidth: 'w-[280px] lg:w-[310px]',
    },
    {
      left: {
        id: 3,
        num: '03',
        title: 'Better Production Control',
        desc: 'Monitor planned versus actual production output and quickly identify production activities requiring management attention, ensuring better control over production targets.',
        icon: SlidersHorizontal,
      },
      right: {
        id: 6,
        num: '06',
        title: 'Data-Driven Management Decisions',
        desc: 'Transform daily production data into meaningful performance insights, helping management evaluate operational results, identify improvement opportunities, and drive continuous improvement.',
        icon: BarChart3,
      },
      gapWidth: 'w-[200px] lg:w-[220px]',
    },
  ]

  return (
    <section id="business-benefits" className="section-padding relative w-full bg-background overflow-hidden">
      {/* Quầng sáng quang học dịu nhẹ phía sau */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] bg-gradient-to-r from-lnt-cyan/15 via-lnt-blue/10 to-lnt-cyan/15 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* HEADER KHỐI */}
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="heading-section">
            Make Every Sewing Operation{' '}
            <span className="text-lnt-blue">More Productive</span>
          </h2>

          <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-semibold tracking-wider uppercase text-body-muted">
            <span>Real-Time Visibility</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>Line Optimization</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Data-Driven Control</span>
          </div>

          <p className="text-lead mt-4">
            Empowering apparel manufacturing operations with continuous real-time insight, eliminating shop-floor bottlenecks, and elevating sewing line productivity.
          </p>
        </div>

        <div className="relative">
          {/* QUẢ CẦU HẠT NHÂN TRUNG TÂM */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] h-[310px] items-center justify-center pointer-events-none z-10">
            <div className="absolute inset-0 rounded-full border-2 border-lnt-cyan/40 shadow-[0_0_20px_rgba(56,189,248,0.15)]" />
            <div className="absolute inset-3 rounded-full border border-dashed border-lnt-cyan/40 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-lnt-blue/15" />

            <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-lnt-cyan/20 via-lnt-blue/20 to-lnt-cyan/20 blur-xl animate-pulse" />

            <div className="relative z-10 w-44 h-44 rounded-full bg-gradient-to-b from-background via-surface to-lnt-blue/10 p-1.5 shadow-xl border border-white ring-1 ring-slate-200/80 flex items-center justify-center pointer-events-auto group cursor-default">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-background to-lnt-blue/5 flex flex-col items-center justify-center text-center p-3 transition-transform duration-500 group-hover:scale-105">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-lnt-cyan to-lnt-blue text-white flex items-center justify-center shadow-lg shadow-lnt-blue/25 mb-1.5 group-hover:rotate-6 transition-transform duration-300">
                  <Shirt size={24} className="stroke-[2.2]" />
                </div>
                <span className="font-bold text-xs sm:text-sm tracking-wider text-lnt-navy uppercase">
                  Smart <span className="text-lnt-blue">Factory</span>
                </span>
                <span className="text-[10px] font-bold tracking-widest text-body-muted uppercase mt-0.5">
                  Connected MES
                </span>
              </div>
            </div>
          </div>

          {/* DESKTOP VIEW */}
          <div className="hidden lg:block space-y-6 sm:space-y-8 relative z-20">
            {rows.map((row, rIdx) => {
              const isLeftHovered = activeNode === row.left.id
              const isRightHovered = activeNode === row.right.id
              const LeftIcon = row.left.icon
              const RightIcon = row.right.icon

              return (
                <div key={rIdx} className="flex items-center justify-between min-h-[104px]">
                  {/* CÁNH TRÁI */}
                  <div
                    onMouseEnter={() => setActiveNode(row.left.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    className="flex items-center justify-end flex-1 group cursor-pointer"
                  >
                    <div
                      className={`w-full max-w-[360px] px-4.5 py-3.5 rounded-2xl bg-background/95 backdrop-blur-md border transition-all duration-300 shadow-xs ${
                        isLeftHovered
                          ? 'border-lnt-blue bg-lnt-blue/5 shadow-md ring-2 ring-lnt-blue/15 -translate-x-1'
                          : 'border-slate-200/90 hover:border-lnt-blue/50'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1 justify-end">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors tabular-nums ${
                            isLeftHovered
                              ? 'bg-lnt-blue text-white'
                              : 'bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/20'
                          }`}
                        >
                          {row.left.num}
                        </span>
                        <h3
                          className={`text-sm font-bold tracking-tight leading-snug transition-colors ${
                            isLeftHovered ? 'text-lnt-blue' : 'text-lnt-navy'
                          }`}
                        >
                          {row.left.title}
                        </h3>
                      </div>
                      <p className="text-xs text-body-muted leading-relaxed text-right">
                        {row.left.desc}
                      </p>
                    </div>

                    <div className="flex items-center flex-1 min-w-[32px] max-w-[100px] px-1 pointer-events-none">
                      <div
                        className={`w-2 h-2 rounded-full border-2 border-white shrink-0 transition-colors ${
                          isLeftHovered ? 'bg-lnt-blue shadow-xs' : 'bg-lnt-cyan/70'
                        }`}
                      />
                      <div
                        className={`w-full transition-all duration-300 ${
                          isLeftHovered
                            ? 'h-[2px] bg-lnt-blue shadow-[0_0_8px_rgba(8,123,193,0.6)]'
                            : 'h-[1.5px] bg-gradient-to-r from-lnt-cyan/40 to-lnt-blue/60'
                        }`}
                      />
                    </div>

                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 z-30 ${
                        isLeftHovered
                          ? 'bg-lnt-blue text-white shadow-xl scale-125 ring-4 ring-lnt-cyan/30'
                          : 'bg-background text-lnt-blue border-2 border-lnt-cyan/60 hover:border-lnt-blue shadow-md hover:scale-110'
                      }`}
                    >
                      <LeftIcon size={19} className="stroke-[2.2]" />
                    </div>
                  </div>

                  <div className={`${row.gapWidth} shrink-0 pointer-events-none`} />

                  {/* CÁNH PHẢI */}
                  <div
                    onMouseEnter={() => setActiveNode(row.right.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    className="flex items-center justify-start flex-1 group cursor-pointer"
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 z-30 ${
                        isRightHovered
                          ? 'bg-lnt-blue text-white shadow-xl scale-125 ring-4 ring-lnt-cyan/30'
                          : 'bg-background text-lnt-blue border-2 border-lnt-cyan/60 hover:border-lnt-blue shadow-md hover:scale-110'
                      }`}
                    >
                      <RightIcon size={19} className="stroke-[2.2]" />
                    </div>

                    <div className="flex items-center flex-1 min-w-[32px] max-w-[100px] px-1 pointer-events-none">
                      <div
                        className={`w-full transition-all duration-300 ${
                          isRightHovered
                            ? 'h-[2px] bg-lnt-blue shadow-[0_0_8px_rgba(8,123,193,0.6)]'
                            : 'h-[1.5px] bg-gradient-to-r from-lnt-blue/60 to-lnt-cyan/40'
                        }`}
                      />
                      <div
                        className={`w-2 h-2 rounded-full border-2 border-white shrink-0 transition-colors ${
                          isRightHovered ? 'bg-lnt-blue shadow-xs' : 'bg-lnt-cyan/70'
                        }`}
                      />
                    </div>

                    <div
                      className={`w-full max-w-[360px] px-4.5 py-3.5 rounded-2xl bg-background/95 backdrop-blur-md border transition-all duration-300 shadow-xs ${
                        isRightHovered
                          ? 'border-lnt-blue bg-lnt-blue/5 shadow-md ring-2 ring-lnt-blue/15 translate-x-1'
                          : 'border-slate-200/90 hover:border-lnt-blue/50'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1 justify-start">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors tabular-nums ${
                            isRightHovered
                              ? 'bg-lnt-blue text-white'
                              : 'bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/20'
                          }`}
                        >
                          {row.right.num}
                        </span>
                        <h3
                          className={`text-sm font-bold tracking-tight leading-snug transition-colors ${
                            isRightHovered ? 'text-lnt-blue' : 'text-lnt-navy'
                          }`}
                        >
                          {row.right.title}
                        </h3>
                      </div>
                      <p className="text-xs text-body-muted leading-relaxed text-left">
                        {row.right.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* MOBILE / TABLET VIEW (< lg) */}
          <div className="lg:hidden space-y-8">
            <div className="flex justify-center">
              <div className="w-40 h-40 rounded-full bg-gradient-to-b from-background via-surface to-lnt-blue/10 p-1.5 shadow-xl border border-white ring-1 ring-slate-200/80 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-background to-lnt-blue/5 flex flex-col items-center justify-center text-center p-2">
                  <Shirt size={24} className="text-lnt-blue mb-1" />
                  <span className="font-bold text-xs text-lnt-navy uppercase">
                    Smart <span className="text-lnt-blue">Factory</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...rows.map((r) => r.left), ...rows.map((r) => r.right)].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-background border border-slate-200/90 shadow-xs flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-lnt-blue/10 text-lnt-blue flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="stroke-[2.2]" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-lnt-blue tabular-nums">
                          {item.num}
                        </span>
                        <h3 className="text-sm font-bold text-lnt-navy tracking-tight">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-body-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
