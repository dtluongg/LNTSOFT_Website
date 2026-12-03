import React from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Headphones,
  CheckCircle2,
} from 'lucide-react'

export default function AIInsightFinal() {
  return (
    <section id="final-cta" className="section-padding relative w-full bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* EXECUTIVE AURORA PORTAL */}
        <div className="relative rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-slate-950 via-lnt-navy to-lnt-blue-dark border border-lnt-cyan/20 p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden">
          
          {/* Quầng sáng cực quang */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-lnt-cyan/20 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-lnt-blue/30 blur-[120px]" />
          <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-80 h-80 rounded-full bg-lnt-cyan/15 blur-[100px]" />

          {/* Lưới tọa độ công nghệ ẩn mờ */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--color-lnt-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-lnt-cyan) 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* CỘT TRÁI */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="tag-badge border-lnt-cyan/30 bg-lnt-cyan/10 backdrop-blur-md text-lnt-cyan shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                <Sparkles size={13} className="text-lnt-cyan" />
                <span>TRANSFORMATION JOURNEY</span>
              </div>

              <h2 className="heading-hero text-white text-balance">
                Ready to Make Your Apparel Business{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lnt-cyan via-sky-300 to-lnt-blue-light">
                  Smarter with AI?
                </span>
              </h2>

              <p className="text-lead text-slate-300 max-w-xl">
                Discover how FXPRO AI Insight Analysis can transform your apparel Business data into actionable intelligence, Gain deeper visibility into business performance, identify potential issues, and empower your management team to make informed decisions with confidence.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-lnt-cyan shrink-0" />
                  <span>Native FXPRO ERP & MES Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-lnt-cyan shrink-0" />
                  <span>Enterprise-Grade Data Security</span>
                </div>
              </div>

            </div>

            {/* CỘT PHẢI */}
            <div className="lg:col-span-5">
              
              <div className="rounded-3xl bg-white/[0.07] backdrop-blur-xl border border-white/15 hover:border-lnt-cyan/40 hover:bg-white/[0.1] p-7 sm:p-9 shadow-2xl transition-all duration-500 space-y-6 group">
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-lnt-cyan text-xs font-bold uppercase tracking-wider">
                    <Headphones size={15} />
                    <span>DIRECT CONSULTATION</span>
                  </div>

                  <h3 className="heading-card sm:text-2xl text-white">
                    Let's Explore FXPRO AI Insight Together
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Talk to our solution specialists.
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    to="/#contact"
                    className="btn-brand-primary group/btn w-full py-3.5 px-8 bg-background hover:bg-surface text-lnt-navy hover:text-lnt-blue shadow-xl"
                  >
                    <span>CONTACT OUR TEAM</span>
                    <ArrowRight size={17} className="transition-transform duration-300 group-hover/btn:translate-x-1 text-lnt-blue" />
                  </Link>
                </div>

                <div className="text-center">
                  <span className="text-xs text-slate-400">
                    Dedicated 1-on-1 Consultation &bull; Tailored for Your Factory
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
