import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <div className="section-padding relative overflow-hidden bg-gradient-to-r from-slate-950 via-lnt-navy to-lnt-blue-dark text-white">
      {/* Subtle decorative glowing mesh */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-lnt-cyan/20 blur-[100px]" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-lnt-blue/20 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold uppercase tracking-[0.25em] text-lnt-cyan"
        >
          LET'S BUILD A SMARTER FUTURE TOGETHER
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading-section mt-3 text-white lg:text-5xl"
        >
          Ready to Transform Your Business?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lead mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg"
        >
          Discover how LNTBOOST Cloud ERP can help you streamline operations, optimize resources
          and achieve sustainable growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/#contact"
            className="btn-brand-primary group bg-background px-7 py-3.5 text-lnt-blue shadow-xl hover:bg-slate-100 hover:text-lnt-blue-hover hover:shadow-2xl"
          >
            Request a Demo
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/#contact"
            className="btn-secondary-pill group border-white/40 bg-white/10 px-7 py-3.5 text-white backdrop-blur-md hover:border-white hover:bg-white/20 hover:text-white"
          >
            Contact Us
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
