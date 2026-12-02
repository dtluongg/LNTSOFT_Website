import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

import { solutionPillars } from './SolutionsData'

function Solutions() {
  const [activeTab, setActiveTab] = useState(0)
  const currentPillar = solutionPillars[activeTab]

  return (
    <section id="solutions" className="relative overflow-hidden bg-[#f8fafc] py-24 sm:py-32">
      {/* Decorative ambient background accents */}
      <div className="pointer-events-none absolute top-10 right-0 h-96 w-96 rounded-full bg-cyan-200/30 blur-[100px] transform-gpu" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-96 w-96 rounded-full bg-blue-200/20 blur-[100px] transform-gpu" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#087bc1]/20 bg-[#087bc1]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#087bc1]"
          >
            <Sparkles size={13} />
            LNTBOOST PLATFORM SUITE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-3xl font-bold tracking-tight text-[#15194f] sm:text-4xl lg:text-5xl"
          >
            Comprehensive Ecosystem for Enterprise Excellence
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            A scalable, modular software suite engineered to harmonize management, optimize
            factory shop-floors, and accelerate end-to-end operational transparency.
          </motion.p>
        </div>

        {/* =====================================================
            INTERACTIVE PILLAR TABS (CORE | INDUSTRY | ADD-ONS)
        ===================================================== */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
            {solutionPillars.map((pillar, idx) => {
              const isActive = activeTab === idx
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`relative flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:text-[#087bc1] hover:bg-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePillarTab"
                      className="absolute inset-0 rounded-xl bg-[#087bc1] shadow-md shadow-[#087bc1]/25"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative z-10">{pillar.tabName}</span>
                  <span
                    className={`relative z-10 hidden rounded-full px-2 py-0.5 text-[10px] sm:inline-block ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500'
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
            <h3 className="text-xl font-bold text-[#15194f] sm:text-2xl">
              {currentPillar.headline}
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-slate-500 leading-relaxed">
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
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {currentPillar.items.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#087bc1]/40 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <div>
                    {/* Top Row: Icon + Metric */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#087bc1] transition-colors duration-300 group-hover:bg-[#087bc1] group-hover:text-white group-hover:scale-105">
                        <Icon size={22} />
                      </div>

                      {item.metrics && (
                        <span className="rounded-full bg-slate-50 border border-slate-200/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                          {item.metrics}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h4 className="mt-5 text-base font-bold text-[#15194f] transition-colors duration-200 group-hover:text-[#087bc1]">
                      {item.title}
                    </h4>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {item.desc}
                    </p>

                    {/* Functional Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100/80 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Link */}
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087bc1] transition-all duration-200 group-hover:translate-x-1"
                    >
                      <span>Request Architecture Consultation</span>
                      <ArrowRight size={13} />
                    </a>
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

export default Solutions
