import React from 'react'
import {
  Sparkles,
  Award,
  AlertTriangle,
  TrendingDown,
  Eye,
  ShieldCheck,
  FileCheck2,
  Zap,
  BarChart3,
} from 'lucide-react'

export default function SmartQMSBenefits() {
  const benefits = [
    {
      num: '01',
      title: 'Improved Product Quality',
      desc: 'Maintain consistent product quality through structured inspection processes and systematic defect monitoring.',
      icon: Award,
      colorBadge: 'bg-sky-500 text-white shadow-xs',
      bgCard: 'bg-sky-50/60 border-sky-200/80 hover:border-sky-400 hover:shadow-md',
    },
    {
      num: '02',
      title: 'Early Defect Detection',
      desc: 'Identify quality issues at different manufacturing stages to minimize the risk of defects progressing to subsequent processes.',
      icon: AlertTriangle,
      colorBadge: 'bg-amber-500 text-white shadow-xs',
      bgCard: 'bg-amber-50/50 border-amber-200/80 hover:border-amber-400 hover:shadow-md',
    },
    {
      num: '03',
      title: 'Reduced Rework & Quality Costs',
      desc: 'Detect and address quality problems earlier, helping reduce rework, material waste, and quality-related operating costs.',
      icon: TrendingDown,
      colorBadge: 'bg-emerald-600 text-white shadow-xs',
      bgCard: 'bg-emerald-50/50 border-emerald-200/80 hover:border-emerald-400 hover:shadow-md',
    },
    {
      num: '04',
      title: 'Better Quality Visibility',
      desc: 'Gain real-time visibility into inspection results, defect trends, rejection rates, and overall quality performance.',
      icon: Eye,
      colorBadge: 'bg-blue-600 text-white shadow-xs',
      bgCard: 'bg-blue-50/50 border-blue-200/80 hover:border-blue-400 hover:shadow-md',
    },
    {
      num: '05',
      title: 'Improved Quality Control & Accountability',
      desc: 'Establish clear inspection responsibilities, corrective action ownership, and follow-up tracking.',
      icon: ShieldCheck,
      colorBadge: 'bg-indigo-600 text-white shadow-xs',
      bgCard: 'bg-indigo-50/50 border-indigo-200/80 hover:border-indigo-400 hover:shadow-md',
    },
    {
      num: '06',
      title: 'Accurate Digital Quality Records',
      desc: 'Reduce manual documentation and maintain centralized inspection results, defect records, and quality history.',
      icon: FileCheck2,
      colorBadge: 'bg-cyan-600 text-white shadow-xs',
      bgCard: 'bg-cyan-50/50 border-cyan-200/80 hover:border-cyan-400 hover:shadow-md',
    },
    {
      num: '07',
      title: 'Faster Corrective Actions',
      desc: 'Identify quality issues promptly and coordinate corrective actions to minimize production disruption.',
      icon: Zap,
      colorBadge: 'bg-rose-500 text-white shadow-xs',
      bgCard: 'bg-rose-50/50 border-rose-200/80 hover:border-rose-400 hover:shadow-md',
    },
    {
      num: '08',
      title: 'Data-Driven Quality Decisions',
      desc: 'Transform quality inspection data into meaningful insights to support management decisions and continuous improvement.',
      icon: BarChart3,
      colorBadge: 'bg-purple-600 text-white shadow-xs',
      bgCard: 'bg-purple-50/50 border-purple-200/80 hover:border-purple-400 hover:shadow-md',
    },
  ]

  return (
    <section id="business-benefits" className="relative w-full bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200/80 overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] bg-gradient-to-r from-sky-100/50 via-blue-50/60 to-cyan-100/40 blur-[130px] -z-10" />

      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 rounded-full border border-lnt-blue/30 bg-sky-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-lnt-blue shadow-2xs mb-3.5">
            <Sparkles size={13} className="text-lnt-blue" />
            <span>KEY BUSINESS BENEFITS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-title tracking-tight font-heading leading-snug text-balance">
            Deliver Consistent Quality.{' '}
            <span className="text-lnt-blue">Improve Manufacturing Performance.</span>
          </h2>
        </div>

        {/* 8 Cards Grid: 4 columns x 2 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => {
            const Icon = b.icon
            return (
              <div
                key={b.num}
                className={`rounded-2xl p-6 border transition-all duration-300 relative group flex flex-col justify-between ${b.bgCard}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono ${b.colorBadge}`}>
                      {b.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-slate-700 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-[17px] font-bold text-lnt-navy font-heading mb-2 leading-snug">
                    {b.title}
                  </h3>

                  <p className="text-sm text-body leading-relaxed font-normal">
                    {b.desc}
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
