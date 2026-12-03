import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Building2, Users, Globe2, type LucideIcon } from 'lucide-react'

const aboutImage =
  'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&w=1600'

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-background">
      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}
      <div className="pointer-events-none absolute top-20 -right-40 h-96 w-96 transform-gpu rounded-full bg-lnt-cyan/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          {/* LEFT — TITLE */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="tag-badge mb-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lnt-blue" />
              Who We Are
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="heading-section max-w-2xl"
            >
              Technology that moves{' '}
              <span className="block text-lnt-blue">business forward.</span>
            </motion.h2>
          </div>

          {/* RIGHT — INTRO */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="text-lead max-w-xl lg:ml-auto"
          >
            LNTSOFT is a technology partner delivering tailored enterprise software and IT
            consulting services. We combine technology, industry expertise and innovation
            to help organizations simplify complexity and embrace digital transformation.
          </motion.p>
        </div>

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}
        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12">
          {/* ===================================================
              IMAGE SHOWCASE (LEFT)
          =================================================== */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative min-h-[460px] overflow-hidden rounded-3xl lg:col-span-7"
          >
            <motion.img
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              src={aboutImage}
              alt="LNTSoft team working in a modern office"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-lnt-navy/75 via-lnt-blue-dark/15 to-transparent" />
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-lnt-cyan/25 blur-3xl" />

            {/* IMAGE CAPTION LABEL */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute right-7 bottom-7 left-7 flex items-end justify-between gap-6"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] text-sky-200 uppercase">
                  LNTSoft
                </p>
                <p className="mt-2 max-w-xs text-lg leading-snug font-bold text-white sm:text-xl">
                  Technology built around people and business.
                </p>
              </div>

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md sm:flex">
                <ArrowUpRight size={20} className="text-white" />
              </div>
            </motion.div>

            {/* EXPERIENCE FLOATING CARD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute top-6 right-6 rounded-2xl border border-white/30 bg-white/90 px-5 py-3.5 shadow-xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lnt-blue/10">
                  <Building2 size={19} className="text-lnt-blue" />
                </div>

                <div>
                  <div className="text-2xl font-bold tracking-tight text-lnt-navy">
                    20+
                  </div>
                  <div className="text-xs font-medium text-body-muted">
                    Years of experience
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ===================================================
              STORY & STATS (RIGHT)
          =================================================== */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* STORY CARD */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.8,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-3xl border border-slate-200 bg-surface p-8 sm:p-10"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-lnt-blue/10">
                <Users size={21} className="text-lnt-blue" />
              </div>

              <h3 className="heading-card leading-relaxed font-semibold">
                We work closely with our clients to understand their challenges and turn
                complex problems into practical technology solutions.
              </h3>

              <p className="text-standard mt-5 text-body-muted">
                From enterprise applications to industry-specific platforms and digital
                transformation initiatives, our goal is to turn technology into
                measurable business value.
              </p>

              <Link
                to="/#solutions"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-lnt-blue transition-colors hover:text-lnt-blue-hover"
              >
                Explore our solutions
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            {/* STATS GRID */}
            <div className="grid grid-cols-2 gap-4">
              <Stat icon={Globe2} value="20+" label="Years of experience" delay={0.2} />
              <Stat icon={Users} value="100+" label="Years combined experience" delay={0.3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   STAT CARD SUB-COMPONENT
========================================================= */
interface StatProps {
  icon: LucideIcon
  value: string
  label: string
  delay: number
}

function Stat({ icon: Icon, value, label, delay }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay }}
      className="group card-surface rounded-3xl hover:-translate-y-1"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-lnt-blue/10 transition-colors duration-300 group-hover:bg-lnt-blue">
        <Icon
          size={18}
          className="text-lnt-blue transition-colors duration-300 group-hover:text-white"
        />
      </div>

      <div className="text-3xl font-bold tracking-tight text-lnt-blue">{value}</div>
      <div className="mt-1.5 text-sm leading-snug text-body-muted">{label}</div>
    </motion.div>
  )
}