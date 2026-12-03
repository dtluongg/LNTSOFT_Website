import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

import { solutionPillars } from './SolutionsData'

export default function Solutions() {
  const [activeTab, setActiveTab] = useState(0)
  const currentPillar = solutionPillars[activeTab]

  return (
    <section id="solutions" className="section-padding relative overflow-hidden bg-surface">
      {/* Decorative ambient background accents */}
      <div className="pointer-events-none absolute top-10 right-0 h-96 w-96 transform-gpu rounded-full bg-lnt-cyan/15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-96 w-96 transform-gpu rounded-full bg-lnt-blue/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="tag-badge"
          >
            <Sparkles size={13} />
            LNTBOOST PLATFORM SUITE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="heading-section mt-4"
          >
            Comprehensive Ecosystem for{' '}
            <span className="block text-lnt-blue">Enterprise Excellence</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lead mt-4"
          >
            A scalable, modular software suite engineered to harmonize management, optimize
            factory shop-floors, and accelerate end-to-end operational transparency.
          </motion.p>
        </div>

        {/* =====================================================
            INTERACTIVE PILLAR TABS (CORE | INDUSTRY | ADD-ONS)
        ===================================================== */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
            {solutionPillars.map((pillar, idx) => {
              const isActive = activeTab === idx
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`relative flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-body hover:bg-slate-50 hover:text-lnt-blue'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePillarTab"
                      className="absolute inset-0 rounded-xl bg-lnt-blue shadow-md shadow-lnt-blue/25"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative z-10">{pillar.tabName}</span>
                  <span
                    className={`relative z-10 hidden rounded-full px-2 py-0.5 text-[10px] sm:inline-block ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-body-muted'
                    }`}
                  >
                    {pillar.badge}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* =====================================================
            PILLAR HEADLINE & DESCRIPTION
        ===================================================== */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPillar.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-8 text-center"
          >
            <h3 className="heading-card sm:text-2xl">
              {currentPillar.headline}
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-body-muted sm:text-sm">
              {currentPillar.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* =====================================================
            SOLUTIONS GRID CARDS
        ===================================================== */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPillar.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={`mt-10 grid gap-6 ${
              currentPillar.items.length === 2
                ? 'mx-auto max-w-4xl grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {currentPillar.items.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="card-surface group relative flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-lnt-navy/5"
                >
                  <div>
                    {/* Top Row: Icon + Metric */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lnt-blue/10 text-lnt-blue transition-all duration-300 group-hover:scale-105 group-hover:bg-lnt-blue group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      {item.metrics && (
                        <span className="rounded-full border border-slate-200/80 bg-surface px-2.5 py-1 text-[11px] font-semibold text-body">
                          {item.metrics}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h4 className="mt-5 text-base font-bold text-lnt-navy transition-colors duration-200 group-hover:text-lnt-blue">
                      {item.title}
                    </h4>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-relaxed text-body-muted">
                      {item.desc}
                    </p>

                    {/* Functional Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100/80 px-2 py-0.5 text-[10px] font-medium text-body"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Link */}
                  <div className="mt-5 pt-1">
                    <Link
                      to="/#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-lnt-blue transition-all duration-200 group-hover:translate-x-1 hover:text-lnt-blue-hover"
                    >
                      <span>Request Architecture Consultation</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}