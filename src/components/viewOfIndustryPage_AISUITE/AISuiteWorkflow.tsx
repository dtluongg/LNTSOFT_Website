import React from 'react'
import {
  UploadCloud,
  ShieldCheck,
  Cpu,
  Layers,
  ChevronRight,
} from 'lucide-react'

export default function AISuiteWorkflow() {
  // 4 Bước chuẩn hóa theo đúng sơ đồ "How FXPRO AI Works"
  const workflowSteps = [
    {
      step: '01',
      position: 'top' as const,
      title: 'Input',
      desc: 'Upload PDF/Excel documents, buyer tech packs, or receive customer order information',
      icon: UploadCloud,
    },
    {
      step: '02',
      position: 'bottom' as const,
      title: 'Validation',
      desc: 'Validate data and identify missing information or potential discrepancies',
      icon: ShieldCheck,
    },
    {
      step: '03',
      position: 'top' as const,
      title: 'FXPRO AI Agent Processing',
      desc: 'AI reads, extracts, interprets, and structures relevant information',
      icon: Cpu,
    },
    {
      step: '04',
      position: 'bottom' as const,
      title: 'FXPRO Modules Integration',
      desc: 'Generate structured business data and connect it to the relevant FXPRO processes.',
      icon: Layers,
    },
  ]

  return (
    <section id="how-it-works" className="section-padding relative w-full bg-background overflow-hidden">
      
      {/* Quầng sáng quang học mềm mại phía sau */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] sm:w-[1200px] h-[450px] bg-gradient-to-r from-lnt-cyan/15 via-lnt-blue/10 to-lnt-cyan/15 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* HEADER KHỐI */}
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="heading-section">
            How FXPRO <span className="text-lnt-blue">AI Works</span>
          </h2>

          <p className="text-lead mt-4">
            A 4-stage intelligent automation workflow transforming unstructured customer orders and tech packs into validated FXPRO operational data.
          </p>
        </div>

        {/* SƠ ĐỒ TIẾN TRÌNH */}
        <div className="w-full overflow-x-auto pb-8 pt-2 custom-scrollbar">
          <div className="min-w-[1040px] relative px-6 lg:px-8">
            
            {/* Trục điều hướng trung tâm */}
            <div className="absolute left-8 right-14 top-[220px] h-[2px] bg-gradient-to-r from-lnt-cyan/40 via-lnt-blue to-lnt-cyan pointer-events-none shadow-[0_0_10px_rgba(8,123,193,0.25)]" />
            <div className="absolute right-10 top-[220px] -translate-y-1/2 text-lnt-blue pointer-events-none flex items-center">
              <ChevronRight size={26} className="stroke-[2.5]" />
            </div>

            {/* Lưới 4 trạm xử lý so le */}
            <div className="grid grid-cols-4 gap-8 lg:gap-10 relative">
              {workflowSteps.map((step, idx) => {
                const isTop = step.position === 'top'
                const Icon = step.icon

                return (
                  <div key={idx} className="relative flex flex-col justify-between h-[440px]">
                    
                    {/* KHU VỰC TRÊN */}
                    <div className="h-[220px] flex flex-col justify-end pb-0 relative">
                      {isTop && (
                        <div className="relative group pb-8 pr-4">
                          
                          <span className="absolute -top-4 right-2 text-6xl sm:text-7xl font-bold text-slate-100/90 group-hover:text-lnt-blue/15 transition-colors select-none pointer-events-none tracking-tighter tabular-nums">
                            {step.step}
                          </span>

                          <div className="relative z-10 w-11 h-11 rounded-2xl bg-lnt-blue/10 text-lnt-blue flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 group-hover:bg-lnt-blue group-hover:text-white transition-all duration-300">
                            <Icon size={20} className="stroke-[2.2]" />
                          </div>

                          <div className="relative z-10 space-y-1.5">
                            <h3 className="text-base font-bold text-lnt-navy tracking-tight leading-snug group-hover:text-lnt-blue transition-colors">
                              {step.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-body-muted leading-relaxed font-normal">
                              {step.desc}
                            </p>
                          </div>

                          <div className="absolute left-5 bottom-0 w-[1.5px] h-8 bg-gradient-to-b from-lnt-cyan/70 to-lnt-blue group-hover:h-9 transition-all duration-300" />
                          <div className="absolute left-[13px] -bottom-1.5 w-4 h-4 rounded-full bg-lnt-blue ring-4 ring-lnt-cyan/25 border-2 border-white shadow-[0_0_10px_rgba(8,123,193,0.5)] z-10 group-hover:scale-125 transition-transform duration-300" />

                        </div>
                      )}
                    </div>

                    {/* KHU VỰC DƯỚI */}
                    <div className="h-[220px] flex flex-col justify-start pt-0 relative">
                      {!isTop && (
                        <div className="relative group pt-8 pr-4">
                          
                          <div className="absolute left-[13px] -top-2 w-4 h-4 rounded-full bg-lnt-blue ring-4 ring-lnt-cyan/25 border-2 border-white shadow-[0_0_10px_rgba(8,123,193,0.5)] z-10 group-hover:scale-125 transition-transform duration-300" />
                          <div className="absolute left-5 top-0 w-[1.5px] h-8 bg-gradient-to-b from-lnt-blue to-lnt-cyan/70 group-hover:h-9 transition-all duration-300" />

                          <span className="absolute top-2 right-2 text-6xl sm:text-7xl font-bold text-slate-100/90 group-hover:text-lnt-blue/15 transition-colors select-none pointer-events-none tracking-tighter tabular-nums">
                            {step.step}
                          </span>

                          <div className="relative z-10 w-11 h-11 rounded-2xl bg-lnt-blue/10 text-lnt-blue flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 group-hover:bg-lnt-blue group-hover:text-white transition-all duration-300">
                            <Icon size={20} className="stroke-[2.2]" />
                          </div>

                          <div className="relative z-10 space-y-1.5">
                            <h3 className="text-base font-bold text-lnt-navy tracking-tight leading-snug group-hover:text-lnt-blue transition-colors">
                              {step.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-body-muted leading-relaxed font-normal">
                              {step.desc}
                            </p>
                          </div>

                        </div>
                      )}
                    </div>

                  </div>
                )
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
