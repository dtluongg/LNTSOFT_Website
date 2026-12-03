import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  PhoneCall,
} from 'lucide-react'

export default function IndustryCTA() {
  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-br from-slate-950 via-lnt-navy to-lnt-blue-dark text-white">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-lnt-cyan/20 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-lnt-blue/25 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center">
        
        {/* Badge */}
        <div className="tag-badge border-lnt-cyan/30 bg-white/10 backdrop-blur-md text-lnt-cyan mb-5 shadow-xs">
          <Sparkles size={13} className="text-lnt-cyan" />
          <span>TAILORED INDUSTRY DEPLOYMENT</span>
        </div>

        {/* Tiêu đề H2: Font Inter, bold 700, leading chặt chẽ */}
        <h2 className="heading-hero max-w-3xl mx-auto text-white">
          Ready to Modernize Your Industry Operations?
        </h2>

        {/* Đoạn mô tả */}
        <p className="text-lead mt-4 text-slate-200/90 max-w-2xl mx-auto">
          Partner with LNT Software engineers for a comprehensive operational audit, pilot rollout roadmap, and seamless enterprise system integration.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/#contact"
            className="btn-brand-primary group w-full sm:w-auto bg-background px-7 py-3.5 text-lnt-navy shadow-xl hover:bg-surface hover:text-lnt-blue"
          >
            <span>Schedule an Industry Consultation</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href="tel:+84900000000"
            className="btn-secondary-pill w-full sm:w-auto border-white/30 bg-white/10 backdrop-blur-md px-6 py-3.5 text-white hover:border-white hover:bg-white/20 hover:text-white"
          >
            <PhoneCall size={15} />
            <span>Speak with an Architect</span>
          </a>
        </div>

        {/* Trust Points */}
        <div className="mt-10 max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs text-slate-300 font-medium">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-400" />
            <span>Guaranteed Zero-Downtime Migration</span>
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-lnt-cyan" />
            <span>Banking & Enterprise Security Compliance</span>
          </span>
          <span className="flex items-center gap-2">
            <Clock size={16} className="text-amber-300" />
            <span>24/7 Dedicated SLA & On-Site Support</span>
          </span>
        </div>

      </div>
    </section>
  )
}
