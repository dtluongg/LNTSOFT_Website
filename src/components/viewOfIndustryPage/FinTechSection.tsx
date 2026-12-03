import React from 'react'
import { Link } from 'react-router-dom'
import {
  Landmark,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react'
import FinTechArchitectureSuite from '../viewOfHomePage/Industry/FinTechArchitectureSuite'

export default function FinTechSection() {
  const metrics = [
    { value: '< 1.2s', label: 'API Settlement' },
    { value: '99.98%', label: 'Recon Match Rate' },
    { value: 'ISO 20022', label: 'Banking Compliance' },
  ]

  const bulletPoints = [
    'Cloud-native Open Banking Gateway connecting seamlessly to corporate banking APIs & global payment networks.',
    'Real-time multi-bank automated transaction reconciliation with AI-powered invoice-matching ledger.',
    'High-throughput treasury microservices engineered for automated batch payroll, B2B payouts, and predictive cashflow.',
  ]

  return (
    <section id="fintech" className="section-padding bg-background scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div>
            <div className="tag-badge border-emerald-500/25 bg-emerald-500/10 text-emerald-700 mb-2 py-1 tracking-wider">
              <Landmark size={14} />
              <span>ENTERPRISE OPEN BANKING & CORPORATE TREASURY</span>
            </div>
            <h2 className="heading-section">
              FinTech Infrastructure & Open Banking Solutions
            </h2>
            <p className="text-lead mt-1.5 max-w-2xl">
              High-throughput financial software engineering bridging corporate ERPs with modern banking networks.
            </p>
          </div>

          {/* Metric cards */}
          <div className="flex items-center gap-3 shrink-0">
            {metrics.map((m, idx) => (
              <div key={idx} className="rounded-2xl bg-surface border border-slate-200 px-4 py-2.5 text-center min-w-[105px]">
                <div className="text-base sm:text-lg font-bold text-lnt-navy tabular-nums">{m.value}</div>
                <div className="text-[11px] text-body-muted font-semibold">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FinTech Interactive Platform Suite */}
      <div className="w-full">
        <FinTechArchitectureSuite />
      </div>

      {/* Section Footer: Checklist & CTA */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-2xl bg-surface border border-slate-200">
          <div className="space-y-2">
            {bulletPoints.map((point, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-body font-medium">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <Link
            to="/#contact"
            className="btn-brand-primary shrink-0 px-6 py-3 text-xs sm:text-sm"
          >
            <span>Request FinTech Platform Demo</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

