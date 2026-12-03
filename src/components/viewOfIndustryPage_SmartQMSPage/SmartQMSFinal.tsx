import React from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Headphones,
  CheckCircle2,
} from 'lucide-react'

export default function SmartQMSFinal() {
  return (
    <section id="final-cta" className="section-padding relative w-full bg-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* EXECUTIVE AURORA PORTAL */}
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-lnt-navy to-lnt-blue-dark border border-lnt-cyan/20 p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden">
          {/* Aurora Glows */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-lnt-cyan/20 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-lnt-blue/30 blur-[120px]" />
          <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-80 h-80 rounded-full bg-lnt-blue-light/15 blur-[100px]" />

          {/* Grid Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--color-lnt-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-lnt-cyan) 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="tag-badge !border-lnt-cyan/30 !bg-lnt-cyan/10 !text-lnt-cyan backdrop-blur-md">
                <Sparkles size={13} className="text-lnt-cyan" />
                <span>FXPRO SMART QMS</span>
              </div>

              <h2 className="heading-hero !text-white text-balance">
                Make Quality Management{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lnt-cyan via-lnt-blue-light to-white">
                  Smarter, Faster &amp; More Effective.
                </span>
              </h2>

              <p className="text-base sm:text-lg font-semibold text-lnt-cyan leading-snug">
                Take control of your manufacturing quality processes with FXPRO Smart QMS.
              </p>

              <div className="text-standard !text-slate-300 space-y-3 max-w-xl">
                <p>
                  Connect inspection activities, monitor defects, manage corrective actions, and gain real-time visibility into quality performance through one integrated solution.
                </p>
                <p className="font-semibold text-white">
                  Improve product quality. Reduce rework. Drive continuous improvement.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-lnt-cyan shrink-0" />
                  <span>Native FXPRO ERP &amp; MES Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-lnt-cyan shrink-0" />
                  <span>Digital Quality &amp; Audit Traceability</span>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/[0.07] backdrop-blur-xl border border-white/15 hover:border-lnt-cyan/40 hover:bg-white/[0.1] p-7 sm:p-8 shadow-2xl transition-all duration-500 space-y-5 group">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-lnt-cyan text-xs font-bold uppercase tracking-[0.2em]">
                    <Headphones size={15} />
                    <span>DIRECT CONSULTATION</span>
                  </div>

                  <h3 className="heading-card !text-white">
                    Request a Demo Today.
                  </h3>

                  <p className="text-standard !text-slate-300">
                    Talk to our solution specialists.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    to="/#contact"
                    className="btn-brand-primary w-full py-3.5 !bg-white !text-lnt-navy hover:!bg-surface shadow-xl group/btn"
                  >
                    <span>CONTACT OUR TEAM</span>
                    <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1 text-lnt-blue" />
                  </Link>

                  <p className="text-center text-xs text-slate-400">
                    No commitment required • Tailored to your QA processes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
