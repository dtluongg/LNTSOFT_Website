import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Landmark,
  Layers,
  Scissors,
  Sparkles,
} from 'lucide-react'
import ApparelArchitectureSuite from './ApparelArchitectureSuite'

function IndustryFocus() {
  return (
    <section id="industries" className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="tag-badge">
            <Layers size={13} />
            INDUSTRY SPECIALIZATION
          </div>

          <h2 className="heading-section mt-4">
            Engineered for High-Stakes Industries
          </h2>

          <p className="text-lead mt-4">
            Generic ERP systems fall short when specialized industry complexities arise.
            LNTSoft delivers domain-specific engineering battle-tested for manufacturing and finance.
          </p>
        </div>

        {/* =========================================================================
            FLAGSHIP 1: APPAREL & GARMENT MANUFACTURING EXECUTION
        ========================================================================= */}
        <div className="mt-16 w-full">
          {/* Top Header & Metrics Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-lnt-blue/20 bg-lnt-blue/5 px-3 py-1 text-xs font-semibold text-lnt-blue">
                <Scissors size={14} />
                Textile & Garment Production MES
              </div>
              <h3 className="heading-section mt-3">
                Apparel ERP & Manufacturing Execution
              </h3>
              <p className="text-lead mt-3">
                End-to-end garment production management designed to handle the fast-paced,
                high-mix realities of modern textile factories. Powered by the{' '}
                <strong>FX PRO Product Suite</strong>.
              </p>
            </div>

            {/* Metric Benchmarks */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <div className="rounded-2xl bg-surface border border-slate-200/80 px-4 py-3 text-center shadow-2xs">
                <div className="text-xl sm:text-2xl font-bold text-lnt-navy">+28%</div>
                <div className="text-xs text-body-muted font-medium">Sewing Efficiency</div>
              </div>
              <div className="rounded-2xl bg-lnt-blue/5 border border-lnt-blue/20 px-4 py-3 text-center shadow-2xs">
                <div className="text-xl sm:text-2xl font-bold text-lnt-blue">-35%</div>
                <div className="text-xs text-body-muted font-medium">Fabric Wastage</div>
              </div>
              <div className="rounded-2xl bg-surface border border-slate-200/80 px-4 py-3 text-center shadow-2xs">
                <div className="text-xl sm:text-2xl font-bold text-lnt-navy">100%</div>
                <div className="text-xs text-body-muted font-medium">Traceability</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sơ đồ kiến trúc 4 tầng xếp lớp chuẩn như trong Microsoft Word trên nền xanh cyan của web cũ */}
      <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-x-auto bg-suite-bg py-8 sm:py-10 my-6 shadow-inner">
        <ApparelArchitectureSuite />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200/80 pt-6">
          <div className="flex items-center gap-2 text-xs text-body-muted">
            <Sparkles size={14} className="text-lnt-blue" />
            <span>Full modular interoperability across sewing lines, warehouses, and executive accounting.</span>
          </div>
          <a
            href="#contact"
            className="btn-brand-primary px-5 py-2.5 text-xs sm:text-sm"
          >
            <span>Request Apparel Case Study</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* =========================================================================
            FLAGSHIP 2: FINTECH & FINANCIAL MANAGEMENT
        ========================================================================= */}
        <div className="mt-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="card-surface group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-white via-surface to-lnt-blue/5 p-8 sm:p-10 hover:shadow-xl hover:shadow-lnt-navy/5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lnt-blue/10 text-lnt-blue-dark">
                    <Landmark size={24} />
                  </span>
                  <span className="rounded-full border border-lnt-blue/20 bg-lnt-blue/5 px-3 py-1 text-xs font-semibold text-lnt-blue-dark">
                    Banking & FinTech Core
                  </span>
                </div>

                <h3 className="heading-card mt-4 sm:text-3xl">
                  FinTech Integration & Core Banking Systems
                </h3>

                <p className="text-lead mt-3">
                  Banking-grade financial architecture tailored for microfinance, leasing,
                  wealth management, and high-frequency digital payment settlement gateways.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-2.5 text-xs text-body sm:text-sm">
                    <CheckCircle2 size={16} className="shrink-0 text-lnt-blue-dark mt-0.5" />
                    <span>
                      <strong>Automated Multi-Entity Settlement:</strong> Real-time reconciliation across subsidiary branches and currencies.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-body sm:text-sm">
                    <CheckCircle2 size={16} className="shrink-0 text-lnt-blue-dark mt-0.5" />
                    <span>
                      <strong>Regulatory & Tax Compliance:</strong> Automated audit trails conforming to strict banking governance.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-body sm:text-sm">
                    <CheckCircle2 size={16} className="shrink-0 text-lnt-blue-dark mt-0.5" />
                    <span>
                      <strong>High-Security Architecture:</strong> Hardware encryption, dual-control authorization, and zero-trust APIs.
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#contact"
                    className="btn-brand-primary group/btn bg-lnt-navy hover:bg-lnt-blue-dark px-5 py-3 text-xs sm:text-sm"
                  >
                    <span>Consult FinTech Architects</span>
                    <ArrowUpRight size={14} className="transition-transform group-hover/btn:translate-x-0.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Proven Metric Badges & Assurance */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="rounded-2xl border border-lnt-blue/15 bg-background/90 p-6 shadow-sm space-y-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-body-muted">
                    Mission-Critical Benchmarks
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="rounded-xl bg-surface p-3 border border-slate-100">
                      <div className="text-xl font-bold text-lnt-navy">10k+</div>
                      <div className="text-xs text-body-muted">Txns / Sec</div>
                    </div>
                    <div className="rounded-xl bg-lnt-blue/5 p-3 border border-lnt-blue/15">
                      <div className="text-xl font-bold text-lnt-blue-dark">ISO 20022</div>
                      <div className="text-xs text-body-muted">Compliant Core</div>
                    </div>
                    <div className="rounded-xl bg-surface p-3 border border-slate-100">
                      <div className="text-xl font-bold text-lnt-navy">Zero</div>
                      <div className="text-xs text-body-muted">Discrepancy</div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 text-xs text-body leading-relaxed">
                    Designed for high-throughput transactional resilience with microservices architecture and PCI-DSS compliant workflows.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default IndustryFocus
