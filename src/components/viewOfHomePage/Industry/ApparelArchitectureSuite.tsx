import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion'
import { apparelModulesData, type ApparelModuleDetail } from './apparelModulesData'
import ModuleShowcaseModal from '@/components/common/ModuleShowcaseModal'

export type ApparelModule = ApparelModuleDetail
export const apparelModules = apparelModulesData

// ─── Animation variants ─────────────────────────────────────────────────────

/** Each oval layer slides up from below and fades in */
const layerVariants = {
  hidden: { opacity: 0, y: 60, scaleX: 0.82 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scaleX: 1,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

/** Scan-line that sweeps across an ellipse once */
const scanVariants = {
  hidden: { x: -720, opacity: 0 },
  visible: (delay: number) => ({
    x: 720,
    opacity: [0, 0.55, 0.55, 0],
    transition: { duration: 1.1, delay, ease: 'easeInOut' },
  }),
}

// ─── Floating scan-line overlay component (entrance — fires once) ─────────────
function ScanLine({ ovalY, ry, delay }: { ovalY: number; ry: number; delay: number }) {
  return (
    <motion.rect
      x={0}
      y={ovalY - ry + 4}
      width={60}
      height={ry * 2 - 8}
      rx={4}
      fill="url(#scanGrad)"
      custom={delay}
      variants={scanVariants}
      initial="hidden"
      animate="visible"
    />
  )
}

// ─── Hover scan-line: repeats continuously while oval is hovered ──────────────
function HoverScanLine({ ovalY, ry, active }: { ovalY: number; ry: number; active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.rect
          key="hover-beam"
          x={0}
          y={ovalY - ry + 4}
          width={60}
          height={ry * 2 - 8}
          rx={4}
          fill="url(#scanGradHover)"
          initial={{ x: -720, opacity: 0 }}
          animate={{ x: 720, opacity: [0, 0.8, 0.8, 0] }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.5, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.25 }}
        />
      )}
    </AnimatePresence>
  )
}

// ─── Hover rim glow: bright edge outline on the active oval ──────────────────
function HoverRimGlow({
  cx, cy, rx, ry, active,
}: {
  cx: number; cy: number; rx: number; ry: number; active: boolean
}) {
  return (
    <AnimatePresence>
      {active && (
        <motion.ellipse
          key="rim-glow"
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          stroke="rgba(100,220,255,0.55)"
          strokeWidth={3}
          initial={{ opacity: 0, strokeWidth: 1 }}
          animate={{ opacity: [0.5, 1, 0.5], strokeWidth: [2, 4, 2] }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity }}
        />
      )}
    </AnimatePresence>
  )
}

// ─── Pulsing ring on an oval ─────────────────────────────────────────────────
function PulseRing({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return (
    <motion.ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill="none"
      stroke="rgba(100,200,255,0.35)"
      strokeWidth={2}
      initial={{ opacity: 0.6, scaleX: 1, scaleY: 1 }}
      animate={{ opacity: 0, scaleX: 1.04, scaleY: 1.35 }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', repeatDelay: 0.8 }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    />
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ApparelArchitectureSuite() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredOval, setHoveredOval] = useState<string | null>(null)
  const [scale, setScale] = useState<number>(1)

  useEffect(() => {
    const handleResize = () => {
      const w = typeof window !== 'undefined' ? window.innerWidth : 1440
      if (w < 1440) {
        const newScale = Math.min(1, Math.max(0.48, (w - 32) / 1400))
        setScale(newScale)
      } else {
        setScale(1)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-80px' })
  const svgControls = useAnimation()
  const total = apparelModules.length

  const hoveredModule = apparelModules.find((m) => m.id === hoveredId)

  // Geometry for 4 Flat Oval Shapes
  const svgW = 1400
  const svgH = 370
  const cx = 700
  const rx = 670
  const ry = 74

  // 4 Oval Centers
  const y1 = 92 // Oval 1 (Top Blue Plate)
  const y2 = 130 // Oval 2 (Sky Blue Plate)
  const y3 = 168 // Oval 3 (Navy Blue Plate)
  const y4 = 206 // Oval 4 (Bottom Charcoal Plate)

  // 22 Modules along the top arc of Oval 1
  const getCoordinates = (index: number) => {
    const leftStart = 35
    const leftEnd = 1365
    const left = leftStart + (index / (total - 1)) * (leftEnd - leftStart)
    const mid = 700
    const u = (left - mid) / 670
    const top = 152 - ry * Math.sqrt(Math.max(0, 1 - 0.95 * u * u)) - 42
    return { left, top }
  }

  // Trigger oval layer animations when section enters the viewport
  useEffect(() => {
    if (isInView) {
      svgControls.start('visible')
    }
  }, [isInView, svgControls])

  return (
    <div
      ref={containerRef}
      className="w-full pt-1 pb-4 overflow-visible flex justify-center relative z-20 transition-all duration-200"
      style={{
        height: `${400 * scale}px`,
      }}
    >
      <div
        className="relative w-[1400px] h-[370px] shrink-0 overflow-visible origin-top transition-transform duration-150"
        style={{
          transform: `scale(${scale})`,
        }}
      >

        {/* =========================================================
            4 TẤM OVAL — animated layers
        ========================================================= */}
        <div className="absolute top-[60px] left-0 w-[1400px] h-[370px] z-0 select-none">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-full select-none"
            xmlns="http://www.w3.org/2000/svg"
            overflow="visible"
            style={{ pointerEvents: 'none' }}
          >
            <defs>
              {/* Drop shadow */}
              <filter id="ovalDropShadow" x="-5%" y="-5%" width="110%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#040d18" floodOpacity="0.4" />
              </filter>

              {/* Glow filter for scan highlight */}
              <filter id="scanGlow" x="-20%" y="-80%" width="140%" height="260%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>

              {/* Gradient for scan line beam */}
              <linearGradient id="scanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64c8ff" stopOpacity="0" />
                <stop offset="40%" stopColor="#64c8ff" stopOpacity="0.6" />
                <stop offset="60%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#64c8ff" stopOpacity="0" />
              </linearGradient>

              {/* Gradient for hover scan beam */}
              <linearGradient id="scanGradHover" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a0e8ff" stopOpacity="0" />
                <stop offset="35%" stopColor="#7dd8ff" stopOpacity="0.7" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="75%" stopColor="var(--color-accent-gold)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="var(--color-accent-gold)" stopOpacity="0" />
              </linearGradient>

              {/* Edge highlight gradient on top of oval 1 */}
              <radialGradient id="rimGlow" cx="50%" cy="0%" r="50%">
                <stop offset="0%" stopColor="#9ee8ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#9ee8ff" stopOpacity="0" />
              </radialGradient>

              {/* Clip paths so scan stays inside each oval */}
              <clipPath id="clip4"><ellipse cx={cx} cy={y4} rx={rx} ry={ry} /></clipPath>
              <clipPath id="clip3"><ellipse cx={cx} cy={y3} rx={rx} ry={ry} /></clipPath>
              <clipPath id="clip2"><ellipse cx={cx} cy={y2} rx={rx} ry={ry} /></clipPath>
              <clipPath id="clip1"><ellipse cx={cx} cy={y1} rx={rx} ry={ry} /></clipPath>
            </defs>

            {/* ── OVAL 4 — Charcoal ── */}
            <motion.g
              id="oval-4"
              custom={0}
              variants={layerVariants}
              initial="hidden"
              animate={svgControls}
              style={{ transformOrigin: `${cx}px ${y4}px`, pointerEvents: 'all', cursor: 'default' }}
              onMouseEnter={() => setHoveredOval('oval-4')}
              onMouseLeave={() => setHoveredOval(null)}
            >
              <ellipse cx={cx} cy={y4} rx={rx} ry={ry} fill="var(--color-oval-4)" />
              <text x={cx} y="265" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" letterSpacing="2.5" style={{ fontFamily: 'var(--font-heading)' }}>
                CLOUD – BASED PLATFORM
              </text>
              <g clipPath="url(#clip4)" filter="url(#scanGlow)">
                <ScanLine ovalY={y4} ry={ry} delay={0.15} />
              </g>
              <g clipPath="url(#clip4)" filter="url(#scanGlow)">
                <HoverScanLine ovalY={y4} ry={ry} active={hoveredOval === 'oval-4'} />
              </g>
              <HoverRimGlow cx={cx} cy={y4} rx={rx} ry={ry} active={hoveredOval === 'oval-4'} />
            </motion.g>

            {/* ── OVAL 3 — Navy ── */}
            <motion.g
              id="oval-3"
              filter="url(#ovalDropShadow)"
              custom={0.18}
              variants={layerVariants}
              initial="hidden"
              animate={svgControls}
              style={{ transformOrigin: `${cx}px ${y3}px`, pointerEvents: 'all', cursor: 'default' }}
              onMouseEnter={() => setHoveredOval('oval-3')}
              onMouseLeave={() => setHoveredOval(null)}
            >
              <ellipse cx={cx} cy={y3} rx={rx} ry={ry} fill="var(--color-oval-3)" />
              <text x={cx} y="227" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700" letterSpacing="2" style={{ fontFamily: 'var(--font-heading)' }}>
                USER-FRIENDLY API
              </text>
              <g clipPath="url(#clip3)" filter="url(#scanGlow)">
                <ScanLine ovalY={y3} ry={ry} delay={0.38} />
              </g>
              <g clipPath="url(#clip3)" filter="url(#scanGlow)">
                <HoverScanLine ovalY={y3} ry={ry} active={hoveredOval === 'oval-3'} />
              </g>
              <HoverRimGlow cx={cx} cy={y3} rx={rx} ry={ry} active={hoveredOval === 'oval-3'} />
            </motion.g>

            {/* ── OVAL 2 — Sky Blue ── */}
            <motion.g
              id="oval-2"
              filter="url(#ovalDropShadow)"
              custom={0.36}
              variants={layerVariants}
              initial="hidden"
              animate={svgControls}
              style={{ transformOrigin: `${cx}px ${y2}px`, pointerEvents: 'all', cursor: 'default' }}
              onMouseEnter={() => setHoveredOval('oval-2')}
              onMouseLeave={() => setHoveredOval(null)}
            >
              <ellipse cx={cx} cy={y2} rx={rx} ry={ry} fill="var(--color-oval-2)" />
              <text x={cx} y="189" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700" letterSpacing="1.8" style={{ fontFamily: 'var(--font-heading)' }}>
                CUSTOMER -SPECIFIC NEXT-GENERATION FRAMEWORK
              </text>
              <g clipPath="url(#clip2)" filter="url(#scanGlow)">
                <ScanLine ovalY={y2} ry={ry} delay={0.6} />
              </g>
              <g clipPath="url(#clip2)" filter="url(#scanGlow)">
                <HoverScanLine ovalY={y2} ry={ry} active={hoveredOval === 'oval-2'} />
              </g>
              <HoverRimGlow cx={cx} cy={y2} rx={rx} ry={ry} active={hoveredOval === 'oval-2'} />
            </motion.g>

            {/* ── OVAL 1 — Top Blue (with rim glow + pulse rings) ── */}
            <motion.g
              id="oval-1"
              filter="url(#ovalDropShadow)"
              custom={0.54}
              variants={layerVariants}
              initial="hidden"
              animate={svgControls}
              style={{ transformOrigin: `${cx}px ${y1}px`, pointerEvents: 'all', cursor: 'default' }}
              onMouseEnter={() => setHoveredOval('oval-1')}
              onMouseLeave={() => setHoveredOval(null)}
            >
              <ellipse cx={cx} cy={y1} rx={rx} ry={ry} fill="var(--color-oval-1)" />
              <ellipse cx={cx} cy={y1 - ry * 0.5} rx={rx * 0.85} ry={ry * 0.45} fill="url(#rimGlow)" />

              {/* Default Logo (visible when no module is hovered) */}
              <g transform={`translate(${cx - 140}, ${y1 + 16})`}>
                <rect x="0" y="0" width="46" height="42" rx="8" fill="var(--color-lnt-navy)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                <text x="23" y="29" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="900" style={{ fontFamily: 'var(--font-heading)' }}>FX</text>
                <text x="58" y="29" fill="#ffffff" fontSize="26" fontWeight="800" letterSpacing="-0.3" style={{ fontFamily: 'var(--font-heading)' }}>
                  PRO <tspan fontWeight="400" fill="#e2e8f0">Product Suite</tspan>
                </text>
                <text x="58" y="47" fill="#ffffff" opacity="0.9" fontSize="12.5" fontStyle="italic" fontWeight="500" style={{ fontFamily: 'var(--font-sans)' }}>
                  Simplifying your operation
                </text>
              </g>

              {/* Entrance scan beam */}
              <g clipPath="url(#clip1)" filter="url(#scanGlow)">
                <ScanLine ovalY={y1} ry={ry} delay={0.82} />
              </g>
              {/* Hover scan beam */}
              <g clipPath="url(#clip1)" filter="url(#scanGlow)">
                <HoverScanLine ovalY={y1} ry={ry} active={hoveredOval === 'oval-1'} />
              </g>
              <HoverRimGlow cx={cx} cy={y1} rx={rx} ry={ry} active={hoveredOval === 'oval-1'} />
            </motion.g>

            {/* Pulsing rings */}
            {isInView && (
              <>
                <PulseRing cx={cx} cy={y1} rx={rx} ry={ry} />
                <PulseRing cx={cx} cy={y2} rx={rx * 0.9} ry={ry * 0.9} />
              </>
            )}
          </svg>
        </div>

        {/* =========================================================
            LIGHT HOVER HINT BAR (GỌN NHẸ BÊN DƯỚI OVAL KHI DI CHUỘT)
        ========================================================= */}
        <div className="pointer-events-none absolute top-[350px] left-1/2 -translate-x-1/2 z-30 flex justify-center">
          <AnimatePresence mode="wait">
            {hoveredModule ? (
              <motion.div
                key={hoveredModule.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-lnt-navy/90 px-4 py-1.5 text-xs text-white shadow-lg backdrop-blur-md"
              >
                <span className="font-bold text-accent-gold tabular-nums">
                  {String(hoveredModule.number).padStart(2, '0')}
                </span>
                <span className="font-semibold">{hoveredModule.fullName}</span>
                <span className="text-white/50">•</span>
                <span className="text-white/80">Click to open details</span>
              </motion.div>
            ) : (
              <motion.div
                key="idle-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-lnt-navy/60 px-4 py-1 text-xs font-medium text-white/80 backdrop-blur-xs"
              >
                <span>Select any of the 22 modules to explore screens & workflows</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* =========================================================
            22 MODULES: NẰM TRÊN BỀ MẶT TẤM OVAL 1
        ========================================================= */}
        <div className="absolute top-0 left-0 w-full h-full z-20 pointer-events-none overflow-visible">
          {apparelModules.map((item, idx) => {
            const { left, top } = getCoordinates(idx)
            const Icon = item.icon
            const isActive = hoveredId === item.id || selectedId === item.id
            const isDimmed = (hoveredId !== null || selectedId !== null) && !isActive

            return (
              <div
                key={item.id}
                className={`absolute pointer-events-auto transition-all duration-300 ease-out origin-bottom ${
                  isDimmed ? 'opacity-30' : 'opacity-100'
                }`}
                style={{
                  left: `${left}px`,
                  top: `${top}px`,
                  width: '82px',
                  marginLeft: '-41px',
                  zIndex: isActive ? 60 : 20,
                  transform: isActive ? 'scale(1.24) translateY(-10px)' : 'scale(1) translateY(0)',
                }}
              >
                <button
                  type="button"
                  title={item.fullName}
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group w-full flex flex-col items-center cursor-pointer select-none transition-all duration-300 rounded-xl ${
                    isActive
                      ? 'bg-lnt-navy/95 backdrop-blur-md px-2 py-2 border border-accent-gold/60 shadow-2xl shadow-black/70'
                      : 'p-1'
                  }`}
                >
                  {/* Icon dạng vẽ nét, zoom to & xoay 360 khi hover/active */}
                  <div
                    className="flex items-center justify-center transition-all duration-700"
                    style={{
                      transform: isActive ? 'rotateY(360deg) scale(1.15)' : 'rotateY(0deg) scale(1)',
                    }}
                  >
                    <Icon
                      size={32}
                      className={`transition-all duration-300 ${
                        isActive
                          ? 'text-accent-gold drop-shadow-[0_4px_10px_rgba(250,212,0,0.6)]'
                          : 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]'
                      }`}
                    />
                  </div>

                  {/* Chữ chú thích */}
                  <div className="mt-3 flex flex-col items-center justify-center text-center">
                    {item.lines.map((line, lIdx) => (
                      <span
                        key={lIdx}
                        className={`font-sans uppercase whitespace-nowrap transition-all duration-300 ${
                          isActive
                            ? 'text-accent-gold text-[10px] sm:text-[10.5px] font-bold leading-3.5 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                            : 'text-white text-[9px] sm:text-[9.5px] font-semibold leading-3.5 tracking-normal drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]'
                        }`}
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Reusable Detail Modal Popup for all 22 modules */}
      <ModuleShowcaseModal
        items={apparelModules}
        activeId={selectedId}
        onSelectId={setSelectedId}
        categoryLabel="FXPRO Apparel ERP & MES Suite"
      />
    </div>
  )
}
