import React, { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import {
  Scissors,
  Landmark,
  Layers,
  ArrowUpRight,
  CheckCircle2,
  Factory,
  TrendingUp,
} from 'lucide-react'
import ApparelArchitectureSuite from './ApparelArchitectureSuite'
import FinTechArchitectureSuite from './FinTechArchitectureSuite'
import industry1 from '@/assets/components/productPage/industry1.png'

interface IndustryItem {
  id: string
  name: string
  badge: string
  tagline: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  metrics: { value: string; label: string }[]
  bulletPoints: string[]
  ctaText: string
  ctaLink: string
  renderVisual: () => React.ReactNode
}

const INDUSTRIES: IndustryItem[] = [
  // ── 1. Manufacturing ERP ──────────────────────────────────────────────────
  {
    id: 'manufacturing-erp',
    name: 'Manufacturing ERP',
    badge: 'Enterprise Resource Planning',
    tagline: 'What is Manufacturing ERP?',
    icon: Factory,
    metrics: [
      { value: 'End-to-End', label: 'Integration' },
      { value: 'Real-time', label: 'Visibility' },
      { value: '↓ Cost', label: 'Production' },
    ],
    bulletPoints: [
      'Connects departments into one centralized system for full operational control.',
      'Real-time visibility from raw material purchasing to product delivery.',
      'Reduces production costs and supports smarter business decisions.',
    ],
    ctaText: 'Explore Manufacturing ERP',
    ctaLink: '/#contact',
    renderVisual: () => (
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left column: Definition + BI section */}
          <div className="space-y-4 lg:col-span-7">
            <p className="text-lead text-title">
              <span className="font-bold text-lnt-navy">Manufacturing ERP</span>{' '}
              (Enterprise Resource Planning) is an integrated business management software
              system designed specifically for manufacturing companies to manage, monitor,
              and control their entire operations — from raw material purchasing to
              production, finished goods inventory, and delivery.
            </p>
            <p className="text-standard">
              It connects departments into one centralized system, providing{' '}
              <span className="font-semibold text-lnt-blue">real-time visibility</span>,
              improving operational efficiency, reducing costs, and supporting better
              decisions.
            </p>

            {/* Management Reporting & BI card */}
            <div className="rounded-2xl border border-lnt-blue/25 bg-gradient-to-br from-lnt-blue/5 to-transparent p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-lnt-blue/15 text-lnt-blue">
                  <TrendingUp size={14} />
                </span>
                <span className="text-xs font-bold tracking-wider text-lnt-navy uppercase sm:text-sm">
                  Management Reporting & Business Intelligence
                </span>
              </div>

              <div className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                {[
                  'Production performance reports',
                  'Inventory analysis',
                  'Manufacturing cost reports',
                  'Operational KPI dashboards',
                  'Management decision-support reports',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lnt-blue" />
                    <span className="text-xs leading-snug font-medium text-title sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Dashboard image */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200 shadow-xl lg:col-span-5">
            <img
              src={industry1}
              alt="Manufacturing ERP Dashboard — LNT Insight"
              className="mx-auto h-auto max-h-[380px] w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-lnt-navy/85 px-3 py-1.5 text-xs font-semibold text-white shadow backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              LNT Insight — Smart Factory Dashboard
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // ── 2. Apparel ERP & MES ──────────────────────────────────────────────────
  {
    id: 'apparel',
    name: 'Apparel ERP & MES Solution',
    badge: 'Textile & Garment Production MES',
    tagline: 'Apparel ERP & Manufacturing Execution',
    icon: Scissors,
    metrics: [
      { value: '+28%', label: 'Sewing Efficiency' },
      { value: '-35%', label: 'Fabric Wastage' },
      { value: '100%', label: 'Traceability' },
    ],
    bulletPoints: [
      'End-to-end garment production management for fast-paced, high-mix realities.',
      'Real-time line balancing, inline quality inspection, and defect heatmap.',
      'Seamless modular interoperability across sewing lines, warehouse, and ERP.',
    ],
    ctaText: 'Request Apparel Case Study',
    ctaLink: '/#contact',
    renderVisual: () => (
      <div className="relative left-1/2 z-30 w-screen -translate-x-1/2 overflow-visible bg-suite-bg py-1 shadow-inner">
        <ApparelArchitectureSuite />
      </div>
    ),
  },

  // ── 3. FinTech Solutions ──────────────────────────────────────────────────
  {
    id: 'fintech',
    name: 'FinTech Solutions',
    badge: 'Enterprise Open Banking & Corporate Treasury',
    tagline: 'Automated Cashflow & Corporate Banking Integration',
    icon: Landmark,
    metrics: [
      { value: '< 1.2s', label: 'API Settlement' },
      { value: '99.98%', label: 'Recon Match Rate' },
      { value: 'ISO 20022', label: 'Banking Compliance' },
    ],
    bulletPoints: [
      'Cloud-native Open Banking Gateway connecting seamlessly to corporate banking APIs & payment networks.',
      'Real-time multi-bank automated transaction reconciliation with AI-powered invoice-matching ledger.',
      'High-throughput treasury microservices engineered for automated batch payroll, B2B payouts, and predictive cashflow.',
    ],
    ctaText: 'Request FinTech Architecture Demo',
    ctaLink: '/#contact',
    renderVisual: () => <FinTechArchitectureSuite />,
  },
]

export function IndustryFocus() {
  const targetRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  })

  const totalItems = INDUSTRIES.length

  // Lắng nghe tiến độ cuộn an toàn bên trong useEffect
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const index = Math.min(Math.floor(latest * totalItems), totalItems - 1)
      setActiveIndex((prev) => (prev !== index ? index : prev))
    })
    return () => unsubscribe()
  }, [scrollYProgress, totalItems])

  // Hỗ trợ click trực tiếp vào tab để nhảy nhanh đến ngành đó
  const handleTabClick = (index: number) => {
    setActiveIndex(index)
    if (targetRef.current) {
      const rect = targetRef.current.getBoundingClientRect()
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const targetSectionTop = rect.top + scrollTop
      const scrollableDist = targetRef.current.offsetHeight - window.innerHeight

      const targetScroll =
        targetSectionTop + (index / (totalItems - 1)) * Math.max(0, scrollableDist)
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      })
    }
  }

  // Lắng nghe sự kiện click từ Navbar MegaMenu
  useEffect(() => {
    const handleCustomSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ index: number; id: string }>
      if (customEvent.detail && typeof customEvent.detail.index === 'number') {
        handleTabClick(customEvent.detail.index)
      }
    }

    window.addEventListener('industry-select-tab', handleCustomSelect)
    return () => {
      window.removeEventListener('industry-select-tab', handleCustomSelect)
    }
  }, [totalItems])

  const current = INDUSTRIES[activeIndex]
  const IconComponent = current.icon

  return (
    <section
      id="industries"
      ref={targetRef}
      className="relative bg-background"
      style={{ height: `${totalItems * 120}vh` }}
    >
      {/* ── STICKY PANEL: offset top-20 (80px) để không bị navbar che ── */}
      <div
        className="sticky top-20 z-10 flex w-full flex-col justify-between overflow-hidden bg-background"
        style={{ height: 'calc(100vh - 80px)' }}
      >
        {/* ── HEADER ── */}
        <div className="z-20 shrink-0 bg-background pt-6 pb-4">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2.5 px-6 lg:px-8">
            <div className="tag-badge">
              <Layers size={13} /> INDUSTRY FOCUS
            </div>
            <h2 className="heading-section text-center">
              Specialized Industry{' '}
              <span className="text-lnt-blue">Engineering</span>
            </h2>

            {/* Tab bar */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1.5">
              {INDUSTRIES.map((ind, i) => {
                const TabIcon = ind.icon
                const isCurrent = activeIndex === i
                return (
                  <button
                    type="button"
                    key={ind.id}
                    onClick={() => handleTabClick(i)}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                      isCurrent
                        ? 'bg-lnt-blue text-white shadow-xs'
                        : 'text-body-muted hover:bg-slate-200/60 hover:text-title'
                    }`}
                  >
                    <TabIcon size={14} />
                    <span>{ind.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div className="relative flex min-h-0 w-full flex-1 flex-col justify-center overflow-visible py-4 sm:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="my-auto flex w-full flex-col justify-center"
            >
              {/* Tiêu đề phân hệ & Chỉ số */}
              <div className="mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between px-6 pb-4 lg:px-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-lnt-blue sm:text-sm">
                    <IconComponent size={15} />
                    <span>{current.badge}</span>
                  </div>
                  <h3 className="heading-card mt-1 sm:text-2xl">
                    {current.tagline}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {current.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="min-w-[90px] rounded-2xl border border-slate-200 bg-surface px-4 py-2 text-center"
                    >
                      <div className="text-base font-bold text-lnt-navy sm:text-lg">
                        {m.value}
                      </div>
                      <div className="text-xs font-medium text-body-muted">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual / Architecture Diagram */}
              <div className="my-auto w-full">{current.renderVisual()}</div>

              {/* Footer: Checklist & CTA */}
              <div className="mx-auto mt-4 flex w-full max-w-7xl shrink-0 items-center justify-between px-6 pt-3 lg:px-8">
                <div className="space-y-1">
                  {current.bulletPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-body sm:text-sm"
                    >
                      <CheckCircle2 size={15} className="shrink-0 text-lnt-blue" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={current.ctaLink}
                  className="btn-brand-primary shrink-0 px-5 py-2.5 text-xs sm:text-sm"
                >
                  <span>{current.ctaText}</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── FOOTER: scroll indicator ── */}
        <div className="shrink-0 py-2.5 text-center text-xs font-medium text-body-muted">
          Cuộn chuột hoặc nhấp chọn tab để chuyển đổi ({activeIndex + 1}/{totalItems})
        </div>
      </div>
    </section>
  )
}

export default IndustryFocus