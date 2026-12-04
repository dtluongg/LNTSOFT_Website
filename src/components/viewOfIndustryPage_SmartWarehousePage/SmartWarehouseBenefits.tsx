import React from 'react'
import {
  LayoutGrid,
  Smartphone,
  Factory,
  Target,
  Eye,
  TrendingDown,
  Users,
  ShieldCheck,
} from 'lucide-react'

export default function SmartWarehouseBenefits() {
  const benefits = [
    {
      num: '01',
      title: 'Optimized Warehouse Space Utilization',
      points: [
        'Maximize warehouse storage capacity through structured warehouse layouts and bin location management.',
        'Identify suitable storage locations based on available capacity.',
        'Improve space utilization and reduce unnecessary inventory movements.',
      ],
      icon: LayoutGrid,
      colorBadge: 'bg-sky-500 text-white shadow-xs',
      bgCard: 'bg-sky-50/60 border-sky-200/80 hover:border-sky-400 hover:shadow-md',
    },
    {
      num: '02',
      title: 'Faster Material Handling & Processing',
      points: [
        'Use PDA-based mobile devices with barcode and QR code scanning for faster warehouse transactions.',
        'Reduce processing time for receiving, storing, transferring, and issuing materials.',
        'Improve transaction accuracy and reduce handling errors.',
      ],
      icon: Smartphone,
      colorBadge: 'bg-amber-500 text-white shadow-xs',
      bgCard: 'bg-amber-50/50 border-amber-200/80 hover:border-amber-400 hover:shadow-md',
    },
    {
      num: '03',
      title: 'Improved Material Availability & Production Support',
      points: [
        'Provide real-time inventory information to support production planning and material requirements.',
        'Improve coordination between warehouse and production operations.',
        'Reduce production delays caused by material shortages or inaccurate stock information.',
      ],
      icon: Factory,
      colorBadge: 'bg-emerald-600 text-white shadow-xs',
      bgCard: 'bg-emerald-50/50 border-emerald-200/80 hover:border-emerald-400 hover:shadow-md',
    },
    {
      num: '04',
      title: 'Higher Inventory Accuracy',
      points: [
        'Minimize manual data entry and transaction errors.',
        'Improve lot-wise inventory tracking and traceability.',
        'Maintain accurate and consistent inventory records.',
      ],
      icon: Target,
      colorBadge: 'bg-blue-600 text-white shadow-xs',
      bgCard: 'bg-blue-50/50 border-blue-200/80 hover:border-blue-400 hover:shadow-md',
    },
    {
      num: '05',
      title: 'Complete Inventory Visibility',
      points: [
        'Monitor inventory balances and stock movements in real time.',
        'Track inventory across multiple warehouses and storage locations.',
        'Identify stock discrepancies and operational issues promptly.',
      ],
      icon: Eye,
      colorBadge: 'bg-indigo-600 text-white shadow-xs',
      bgCard: 'bg-indigo-50/50 border-indigo-200/80 hover:border-indigo-400 hover:shadow-md',
    },
    {
      num: '06',
      title: 'Reduced Operational Costs',
      points: [
        'Reduce administrative workload and paper-based processes.',
        'Minimize inventory losses caused by errors and mismatches.',
        'Optimize warehouse space and inventory utilization.',
      ],
      icon: TrendingDown,
      colorBadge: 'bg-cyan-600 text-white shadow-xs',
      bgCard: 'bg-cyan-50/50 border-cyan-200/80 hover:border-cyan-400 hover:shadow-md',
    },
    {
      num: '07',
      title: 'Improved Team Coordination',
      points: [
        'Connect warehouse teams with production, purchasing, and logistics operations.',
        'Improve information sharing and operational communication.',
        'Enable faster and more informed management decisions.',
      ],
      icon: Users,
      colorBadge: 'bg-rose-500 text-white shadow-xs',
      bgCard: 'bg-rose-50/50 border-rose-200/80 hover:border-rose-400 hover:shadow-md',
    },
    {
      num: '08',
      title: 'Stronger Inventory Control & Traceability',
      points: [
        'Maintain complete and traceable records of warehouse transactions.',
        'Improve inventory accountability and audit readiness.',
        'Strengthen control over raw materials, work-in-progress, and finished goods.',
      ],
      icon: ShieldCheck,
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
            Smart Inventory Control.{' '}
            <span className="text-lnt-blue">Faster Supply Chain Execution.</span>
          </h2>
          <p className="text-lead mt-4">
            Maximize storage capacity, accelerate mobile handling, and strengthen end-to-end inventory accuracy and traceability.
          </p>
        </div>

        {/* 8 Cards Grid: 4 columns x 2 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className={`rounded-2xl p-6 border transition-all duration-300 relative group flex flex-col ${item.bgCard}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums ${item.colorBadge}`}>
                    {item.num}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-background border border-slate-200/90 shadow-2xs flex items-center justify-center text-lnt-navy group-hover:scale-110 transition-transform duration-300">
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-lnt-navy mb-3 leading-snug tracking-tight">
                  {item.title}
                </h3>

                <ul className="space-y-2">
                  {item.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-body font-normal leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lnt-blue/65" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
