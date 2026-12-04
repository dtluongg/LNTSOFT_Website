import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Home, Sparkles, CalendarRange, Factory, ShieldCheck, BarChart3, FileText, Warehouse } from 'lucide-react'

export type ApparelSuiteId = 'ai-suite' | 'smart-planner' | 'smart-factory' | 'smart-qms' | 'ai-insight' | 'worknote' | 'smart-warehouse'

export interface ApparelSuiteNavProps {
  currentSuite: ApparelSuiteId
  onBack?: () => void
  onNavigate?: (page: any, targetId?: string) => void
}

export default function ApparelSuiteNav({ currentSuite, onBack, onNavigate }: ApparelSuiteNavProps) {
  // 7 Phân hệ công nghệ cốt lõi của Apparel ERP & MES Solution
  const suiteItems = [
    {
      id: 'ai-suite' as ApparelSuiteId,
      name: 'AI SUITE',
      to: '/industry/ai-suite',
      icon: Sparkles,
      available: true,
    },
    {
      id: 'smart-planner' as ApparelSuiteId,
      name: 'SMART PLANNER',
      to: '/industry/smart-planner',
      icon: CalendarRange,
      available: true,
    },
    {
      id: 'smart-factory' as ApparelSuiteId,
      name: 'SMART FACTORY',
      to: '/industry/smart-factory',
      icon: Factory,
      available: true,
    },
    {
      id: 'smart-qms' as ApparelSuiteId,
      name: 'SMART QMS',
      to: '/industry/smart-qms',
      icon: ShieldCheck,
      available: true,
    },
    {
      id: 'ai-insight' as ApparelSuiteId,
      name: 'AI INSIGHT',
      to: '/industry/ai-insight',
      icon: BarChart3,
      available: true,
    },
    {
      id: 'worknote' as ApparelSuiteId,
      name: 'WORKNOTE',
      to: '/industry/worknote',
      icon: FileText,
      available: true,
    },
    {
      id: 'smart-warehouse' as ApparelSuiteId,
      name: 'SMART WAREHOUSE',
      to: '/industry/smart-warehouse',
      icon: Warehouse,
      available: true,
    },
  ]

  return (
    <div className="pt-20 sm:pt-24 pb-3 sm:pb-3.5 bg-surface/95 border-b border-slate-200/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* =====================================================================
            HÀNG 1: BREADCRUMB CHUẨN ĐỊNH DANH + NÚT BACK TO INDUSTRY
            Mặc định: Home > Industry Solutions > Apparel ERP & MES Solution
        ===================================================================== */}
        <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-slate-200/70">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-[13px] font-medium text-body-muted flex-wrap">
            <Link to="/" className="hover:text-lnt-blue flex items-center gap-1 transition-colors">
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-slate-400 shrink-0" />
            <Link to="/industry" className="hover:text-lnt-blue transition-colors">
              Industry Solutions
            </Link>
            <ChevronRight size={13} className="text-slate-400 shrink-0" />
            <Link
              to="/industry#apparel"
              onClick={(e) => {
                if (onBack) {
                  e.preventDefault()
                  onBack()
                }
              }}
              className="text-lnt-navy font-bold hover:text-lnt-blue transition-colors"
            >
              Apparel ERP & MES Solution
            </Link>
          </nav>

          <Link
            to="/industry"
            onClick={(e) => {
              if (onBack) {
                e.preventDefault()
                onBack()
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-body hover:text-lnt-blue transition-colors px-3 py-1.5 rounded-full hover:bg-background border border-transparent hover:border-slate-200 cursor-pointer shrink-0"
          >
            <ArrowLeft size={13} />
            <span className="hidden sm:inline">Back to Industry</span>
          </Link>
        </div>

        {/* =====================================================================
            HÀNG 2: DẢI 6 NÚT PILLS CHUYỂN TRANG TỨC THÌ (SUITE NAVIGATOR)
            - 1 chạm chuyển ngay lập tức giữa 6 trang
            - Tự động cuộn ngang mượt mà trên Mobile
        ===================================================================== */}
        <div className="pt-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-[11px] uppercase tracking-wider text-body-muted font-semibold hidden md:inline shrink-0 mr-1">
            Specialized Applications:
          </span>

          {suiteItems.map((suite) => {
            const isActive = suite.id === currentSuite
            const Icon = suite.icon

            return (
              <Link
                key={suite.id}
                to={suite.available ? suite.to : '/industry#apparel'}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate(suite.available ? suite.id : 'industry', suite.available ? undefined : 'apparel')
                  }
                }}
                className={
                  isActive
                    ? 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lnt-blue text-white text-xs font-bold shadow-xs tracking-wider shrink-0 uppercase whitespace-nowrap transition-all cursor-default'
                    : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background hover:bg-lnt-blue/5 text-body hover:text-lnt-blue border border-slate-200/90 hover:border-lnt-blue/40 text-xs font-semibold tracking-wider shrink-0 uppercase whitespace-nowrap transition-all cursor-pointer'
                }
              >
                {isActive ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)] animate-pulse" />
                ) : (
                  <Icon size={12} className="opacity-70" />
                )}
                <span>{suite.name}</span>
                {!suite.available && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-100 text-body-muted font-normal">
                    soon
                  </span>
                )}
              </Link>
            )
          })}
        </div>

      </div>
    </div>
  )
}
