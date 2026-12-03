import React from 'react'
import {
  FileText,
  History,
  Users,
  CheckCircle2,
  TrendingUp,
  Eye,
  ShieldCheck,
  UserPlus,
} from 'lucide-react'

export default function WorkNoteBenefits() {
  const benefits = [
    {
      num: '01',
      title: 'Proper Documentation',
      desc: 'Maintain organized digital records of important notes, tasks, comments, and supporting documents.',
      icon: FileText,
      colorBadge: 'bg-sky-500 text-white shadow-xs',
      bgCard: 'bg-sky-50/60 border-sky-200/80 hover:border-sky-400 hover:shadow-md',
    },
    {
      num: '02',
      title: 'Improved Traceability',
      desc: 'Track task ownership, updates, and completion history for better visibility of business activities.',
      icon: History,
      colorBadge: 'bg-amber-500 text-white shadow-xs',
      bgCard: 'bg-amber-50/50 border-amber-200/80 hover:border-amber-400 hover:shadow-md',
    },
    {
      num: '03',
      title: 'Knowledge Sharing',
      desc: 'Enable teams to share important information, observations, and work-related knowledge.',
      icon: Users,
      colorBadge: 'bg-emerald-600 text-white shadow-xs',
      bgCard: 'bg-emerald-50/50 border-emerald-200/80 hover:border-emerald-400 hover:shadow-md',
    },
    {
      num: '04',
      title: 'Effective Issue Tracking',
      desc: 'Record issues, assign follow-up actions, and monitor their resolution.',
      icon: CheckCircle2,
      colorBadge: 'bg-blue-600 text-white shadow-xs',
      bgCard: 'bg-blue-50/50 border-blue-200/80 hover:border-blue-400 hover:shadow-md',
    },
    {
      num: '05',
      title: 'Continuous Process Improvement',
      desc: 'Use documented information and historical records to identify recurring issues and improvement opportunities.',
      icon: TrendingUp,
      colorBadge: 'bg-indigo-600 text-white shadow-xs',
      bgCard: 'bg-indigo-50/50 border-indigo-200/80 hover:border-indigo-400 hover:shadow-md',
    },
    {
      num: '06',
      title: 'Greater Transparency',
      desc: 'Improve visibility of responsibilities, task progress, and outstanding activities.',
      icon: Eye,
      colorBadge: 'bg-cyan-600 text-white shadow-xs',
      bgCard: 'bg-cyan-50/50 border-cyan-200/80 hover:border-cyan-400 hover:shadow-md',
    },
    {
      num: '07',
      title: 'Compliance Support',
      desc: 'Maintain accessible records and supporting documentation to assist internal reviews and audit requirements.',
      icon: ShieldCheck,
      colorBadge: 'bg-rose-500 text-white shadow-xs',
      bgCard: 'bg-rose-50/50 border-rose-200/80 hover:border-rose-400 hover:shadow-md',
    },
    {
      num: '08',
      title: 'Faster Employee Onboarding',
      desc: 'Help new employees understand previous discussions, work instructions, and ongoing activities through centralized records.',
      icon: UserPlus,
      colorBadge: 'bg-purple-600 text-white shadow-xs',
      bgCard: 'bg-purple-50/50 border-purple-200/80 hover:border-purple-400 hover:shadow-md',
    },
  ]

  return (
    <section id="business-benefits" className="section-padding relative w-full bg-background overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] bg-gradient-to-r from-lnt-cyan/15 via-lnt-blue/10 to-lnt-cyan/15 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="heading-section">
            Better Documentation &amp;{' '}
            <span className="text-lnt-blue">Business Knowledge Management</span>
          </h2>

          <p className="text-lead mt-4">
            Preserve institutional knowledge, keep every order task accountable, and simplify team collaboration and employee onboarding.
          </p>
        </div>

        {/* 8 Cards Grid: 4 columns x 2 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className={`rounded-2xl p-6 border transition-all duration-300 relative group flex flex-col justify-between ${item.bgCard}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums ${item.colorBadge}`}>
                      {item.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-background border border-slate-200/90 shadow-2xs flex items-center justify-center text-lnt-navy group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy mb-2 leading-snug tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-body font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
