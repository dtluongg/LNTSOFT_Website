import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  Play,
  X,
  Users,
  Truck,
  Factory,
  Coins,
  BarChart3,
  Cloud,
  ChevronRight,
} from 'lucide-react'
import { solutionCategories } from './Categories'

export default function Hero() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const scrollToCategory = (categoryId: string) => {
    const el = document.getElementById(categoryId)
    if (el) {
      const navOffset = 90
      const pos = el.getBoundingClientRect().top + window.pageYOffset - navOffset
      window.scrollTo({ top: pos, behavior: 'smooth' })
    }
  }

  return (
    <div className="section-hero relative bg-gradient-to-b from-lnt-blue/5 via-background to-background">
      {/* Background ambient gradient lights */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-lnt-cyan/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 rounded-full bg-lnt-blue/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-6 lg:pr-4">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="tag-badge shadow-xs"
            >
              <Sparkles size={13} className="text-lnt-blue" />
              LNTBOOST CLOUD ERP
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="heading-hero mt-5"
            >
              Integrated Enterprise Solutions for Smarter Business Operations
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lead mt-5 sm:text-lg"
            >
              LNTBOOST Cloud ERP is a powerful, cloud-based platform that connects your core
              business processes — from sales and supply chain to manufacturing, finance and
              reporting — in one unified system.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToCategory('categories-overview')}
                className="btn-brand-primary group px-7 py-3.5"
              >
                Explore Our Solutions
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="btn-secondary-pill group py-3.5"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lnt-blue/10 text-lnt-blue transition-transform duration-300 group-hover:scale-110">
                  <Play size={12} className="fill-current ml-0.5" />
                </span>
                Watch Video
              </button>
            </motion.div>

            {/* Quick Jump Pills */}
            <div className="mt-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-body-muted">
                Quick Jump to Category:
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {solutionCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => scrollToCategory(cat.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-background px-3 py-1.5 text-xs font-medium text-body shadow-2xs transition-all hover:border-lnt-blue hover:bg-lnt-blue/5 hover:text-lnt-blue cursor-pointer"
                  >
                    <cat.icon size={13} className={cat.theme.text} />
                    {cat.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Interactive Canvas */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto flex h-[480px] sm:h-[520px] w-full max-w-[560px] items-center justify-center">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-lnt-cyan/15 via-lnt-blue/10 to-surface p-1 shadow-2xl shadow-lnt-navy/10 backdrop-blur-xl">
                <div
                  className="h-full w-full rounded-[22px] bg-background/70"
                  style={{
                    backgroundImage: 'radial-gradient(var(--color-lnt-blue) 0.75px, transparent 0.75px)',
                    backgroundSize: '24px 24px',
                    opacity: 0.25,
                  }}
                />
              </div>

              {/* Laptop Screen Mockup */}
              <div className="relative z-10 w-[82%] sm:w-[78%] rounded-2xl border border-slate-200/80 bg-background/95 p-3.5 shadow-xl shadow-slate-900/10 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md bg-slate-100 px-3 py-0.5 text-[11px] font-medium text-body">
                    <Cloud size={11} className="text-lnt-blue" />
                    lntboost.cloud.erp/dashboard
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    LIVE 99.9%
                  </span>
                </div>

                <div className="space-y-2.5 pt-3">
                  <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-lnt-navy to-lnt-blue p-3 text-white">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-sky-200 font-medium">
                        Unified Enterprise Backbone
                      </div>
                      <div className="text-sm font-bold">LNTBOOST Cloud ERP</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-sky-200">Total System Sync</div>
                      <div className="text-xs font-semibold text-emerald-300">100% Operational</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-left">
                    <div className="rounded-lg border border-slate-100 bg-surface p-2">
                      <div className="text-[10px] text-body-muted">Active Orders</div>
                      <div className="text-xs font-bold text-title tabular-nums">1,420</div>
                      <span className="text-[9px] font-semibold text-emerald-600">+18% YoY</span>
                    </div>
                    <div className="rounded-lg border border-slate-100 bg-surface p-2">
                      <div className="text-[10px] text-body-muted">Shop OEE</div>
                      <div className="text-xs font-bold text-title tabular-nums">94.8%</div>
                      <span className="text-[9px] font-semibold text-lnt-blue">Optimal</span>
                    </div>
                    <div className="rounded-lg border border-slate-100 bg-surface p-2">
                      <div className="text-[10px] text-body-muted">Inventory Sync</div>
                      <div className="text-xs font-bold text-title">Real-Time</div>
                      <span className="text-[9px] font-semibold text-emerald-600">Multi-Site</span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-100 bg-surface p-2">
                    <div className="flex items-center justify-between text-[10px] font-semibold text-body mb-1">
                      <span>Production & Sales Stream</span>
                      <span className="text-lnt-blue">Live Telemetry</span>
                    </div>
                    <div className="h-12 w-full flex items-end gap-1.5 pt-1">
                      {[40, 65, 50, 85, 70, 95, 60, 80, 90, 75, 100, 88].map((val, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm bg-gradient-to-t from-lnt-blue to-lnt-cyan transition-all duration-300 hover:brightness-110"
                          style={{ height: `${val}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Central Pulsing Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-16 w-16 rounded-full bg-lnt-blue/20 animate-ping" />
                  <div className="flex items-center gap-1.5 rounded-full border-2 border-white bg-lnt-blue px-4 py-1.5 text-xs font-bold text-white shadow-xl shadow-lnt-blue/40">
                    <Sparkles size={12} className="animate-spin" />
                    LNTBOOST
                  </div>
                </div>
              </div>

              {/* 5 Dynamic Interactive Nodes */}
              <motion.button
                type="button"
                onClick={() => scrollToCategory('commercial')}
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="group absolute top-5 left-2 sm:left-4 z-30 flex items-center gap-2.5 rounded-2xl border border-lnt-blue/25 bg-background/95 px-3.5 py-2.5 shadow-lg shadow-lnt-navy/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-lnt-blue cursor-pointer"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lnt-blue text-white shadow-md shadow-lnt-blue/30">
                  <Users size={18} />
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold text-title group-hover:text-lnt-blue">
                    Commercial
                  </div>
                  <div className="text-[10px] text-body-muted">Sales & CRM</div>
                </div>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-lnt-blue" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToCategory('supply-chain')}
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="group absolute top-5 right-2 sm:right-4 z-30 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-background/95 px-3.5 py-2.5 shadow-lg shadow-emerald-900/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-emerald-400 cursor-pointer"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md shadow-emerald-500/30">
                  <Truck size={18} />
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold text-title group-hover:text-emerald-600">
                    Supply Chain
                  </div>
                  <div className="text-[10px] text-body-muted">IWM & Logistics</div>
                </div>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-emerald-600" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToCategory('manufacturing-operations')}
                animate={{ y: [-3, 5, -3] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="group absolute top-[48%] -right-2 sm:right-2 z-30 flex items-center gap-2.5 rounded-2xl border border-purple-200 bg-background/95 px-3.5 py-2.5 shadow-lg shadow-purple-900/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-purple-400 cursor-pointer"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-white shadow-md shadow-purple-500/30">
                  <Factory size={18} />
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold text-title group-hover:text-purple-600">
                    Manufacturing
                  </div>
                  <div className="text-[10px] text-body-muted">MRP & MES</div>
                </div>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-purple-600" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToCategory('financial-management')}
                animate={{ y: [3, -5, 3] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
                className="group absolute bottom-4 right-2 sm:right-8 z-30 flex items-center gap-2.5 rounded-2xl border border-amber-200 bg-background/95 px-3.5 py-2.5 shadow-lg shadow-amber-900/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-amber-400 cursor-pointer"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-md shadow-amber-500/30">
                  <Coins size={18} />
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold text-title group-hover:text-amber-600">
                    Financial Mgmt
                  </div>
                  <div className="text-[10px] text-body-muted">Costing & Control</div>
                </div>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-amber-600" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToCategory('enterprise-management')}
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="group absolute bottom-4 left-2 sm:left-6 z-30 flex items-center gap-2.5 rounded-2xl border border-teal-200 bg-background/95 px-3.5 py-2.5 shadow-lg shadow-teal-900/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-teal-400 cursor-pointer"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md shadow-teal-500/30">
                  <BarChart3 size={18} />
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold text-title group-hover:text-teal-600">
                    Enterprise Mgmt
                  </div>
                  <div className="text-[10px] text-body-muted">BI & Analytics</div>
                </div>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-teal-600" />
              </motion.button>
            </div>

            <div className="mt-3 text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-body-muted">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Interactive System Hub — Click any node to jump to section
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-lnt-blue animate-ping" />
                  <span className="font-bold text-sm tracking-wide text-white">
                    LNTBOOST Cloud ERP Platform Tour
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-slate-950 flex flex-col items-center justify-center p-8 text-center">
                <div className="max-w-lg space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lnt-blue/20 text-lnt-blue border border-lnt-blue/40 shadow-xl">
                    <Play size={28} className="fill-current ml-1" />
                  </div>
                  <h3 className="heading-card text-white sm:text-xl">Watch LNTBOOST Cloud ERP in Action</h3>
                  <p className="text-standard text-slate-400">
                    Experience how our unified platform connects Sales, Supply Chain, Shop-Floor
                    MES, Costing, and Executive BI into one cohesive real-time ecosystem.
                  </p>
                  <div className="pt-2 flex items-center justify-center gap-4">
                    <Link
                      to="/#contact"
                      onClick={() => setIsVideoModalOpen(false)}
                      className="btn-brand-primary py-2.5"
                    >
                      Book 1-on-1 Guided Demo
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
