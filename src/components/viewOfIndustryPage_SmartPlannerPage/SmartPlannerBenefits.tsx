import React from 'react'
import {
  CalendarCheck,
  Cpu,
  Users,
  Activity,
  TrendingUp,
  AlertTriangle,
  BarChart3,
} from 'lucide-react'

export default function SmartPlannerBenefits() {
  // 7 Trụ cột PPC Excellence (> 6 key) theo layout lưới 4 cột chuẩn SmartQMSBenefits
  const benefits = [
    {
      num: '01',
      title: 'Production Planning',
      icon: CalendarCheck,
      colorBadge: 'bg-orange-500 text-white shadow-xs',
      bgCard: 'bg-sky-50/70 border-sky-200/80 hover:border-sky-400 hover:shadow-md',
      bulletColor: 'bg-sky-500',
      bullets: [
        'Create and maintain production plans based on customer demand, forecasts and capacity.',
        'Plan product mix, quantities and timelines.',
        'Ensure material, manpower and machine availability.',
      ],
    },
    {
      num: '02',
      title: 'FXPRO PP & System Management',
      icon: Cpu,
      colorBadge: 'bg-emerald-600 text-white shadow-xs',
      bgCard: 'bg-emerald-50/50 border-emerald-200/80 hover:border-emerald-400 hover:shadow-md',
      bulletColor: 'bg-emerald-500',
      bullets: [
        'Use FXPRO PP to release plans, create Manufacturing Orders (MO), track progress and handle exceptions.',
        'Maintain master data (BOM, routing, work center, etc.).',
        'Update and monitor in real time.',
      ],
    },
    {
      num: '03',
      title: 'Coordination & Communication',
      icon: Users,
      colorBadge: 'bg-amber-500 text-white shadow-xs',
      bgCard: 'bg-amber-50/60 border-amber-200/80 hover:border-amber-400 hover:shadow-md',
      bulletColor: 'bg-amber-500',
      bullets: [
        'Work with multiple departments (Merchandising, Purchase, Stores, Production, Quality, Sales, etc.).',
        'Resolve issues and ensure smooth flow of materials and information.',
        'Align with daily/ weekly/ Monthly plans.',
      ],
    },
    {
      num: '04',
      title: 'Monitoring & Problem Solving',
      icon: Activity,
      colorBadge: 'bg-blue-600 text-white shadow-xs',
      bgCard: 'bg-indigo-50/60 border-indigo-200/80 hover:border-indigo-400 hover:shadow-md',
      bulletColor: 'bg-indigo-500',
      bullets: [
        'Track production progress and meet delivery targets.',
        'Identify and resolve delays, shortages, and capacity constraints.',
        'Take quick decisions to minimize downtime and losses.',
      ],
    },
    {
      num: '05',
      title: 'Continuous Improvement',
      icon: TrendingUp,
      colorBadge: 'bg-emerald-600 text-white shadow-xs',
      bgCard: 'bg-teal-50/60 border-teal-200/80 hover:border-teal-400 hover:shadow-md',
      bulletColor: 'bg-teal-500',
      bullets: [
        'Analyze performance (plan vs actual).',
        'Find root causes of deviations.',
        'Suggest and implement improvement ideas (Kaizen).',
        'Work on cost, time and resource optimization.',
      ],
    },
    {
      num: '06',
      title: 'Exception Handling',
      icon: AlertTriangle,
      colorBadge: 'bg-rose-500 text-white shadow-xs',
      bgCard: 'bg-rose-50/60 border-rose-200/80 hover:border-rose-400 hover:shadow-md',
      bulletColor: 'bg-rose-500',
      bullets: [
        'Handle urgent changes, breakdowns and material shortages.',
        'Replan and reschedule as needed.',
        'Communicate risks and mitigation plans.',
      ],
    },
    {
      num: '07',
      title: 'Data & Reporting',
      icon: BarChart3,
      colorBadge: 'bg-sky-700 text-white shadow-xs',
      bgCard: 'bg-blue-50/60 border-blue-200/80 hover:border-blue-400 hover:shadow-md',
      bulletColor: 'bg-blue-600',
      bullets: [
        'Prepare daily/weekly/monthly production reports.',
        'Analyze data (utilization, adherence, output, bottlenecks).',
        'Support management with MIS and dashboards.',
      ],
    },
  ]

  return (
    <section id="business-benefits" className="section-padding relative w-full bg-surface overflow-hidden">
      {/* Quầng sáng quang học mềm mại tạo chiều sâu không gian */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[520px] bg-gradient-to-r from-lnt-cyan/15 via-lnt-blue/10 to-emerald-50/40 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* HEADER KHỐI */}
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="heading-section">
            FXPRO <span className="text-lnt-blue">Opteze</span>{' '}
            <span className="text-amber-600">PPC Excellence</span>
          </h2>

          <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-semibold tracking-wider uppercase text-body-muted">
            <span>Better Plan</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>Better Execution</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Better Tomorrow</span>
          </div>

          <p className="text-lead mt-4">
            Synchronizing end-to-end production planning and control to eliminate downtime, optimize capacity, and drive continuous factory improvements.
          </p>
        </div>

        {/* 7 Cards Grid: 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.num}
                className={`rounded-2xl p-6 border transition-all duration-300 relative group flex flex-col justify-between ${card.bgCard}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums ${card.colorBadge}`}
                    >
                      {card.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-background border border-slate-200/90 shadow-2xs flex items-center justify-center text-lnt-navy group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy mb-3 leading-snug tracking-tight">
                    {card.title}
                  </h3>

                  <ul className="space-y-2">
                    {card.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-body leading-relaxed font-normal"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${card.bulletColor}`} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
