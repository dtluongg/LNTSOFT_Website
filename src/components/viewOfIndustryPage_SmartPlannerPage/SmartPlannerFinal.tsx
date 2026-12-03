import React from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Headphones,
  CheckCircle2,
} from 'lucide-react'

export default function SmartPlannerFinal() {
  return (
    <section id="final-cta" className="section-padding relative w-full bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* =======================================================================
            EXECUTIVE AURORA PORTAL: KHỐI CANVAS TOÀN CẢNH CAO CẤP
            - Nền Navy sâu thẳm chuyển màu mượt mà kết hợp quầng sáng cực quang Aurora
            - Bố cục 2 cột cân xứng: Tuyên ngôn chuyển đổi số (Trái) & Khối liên hệ kính mờ (Phải)
        ======================================================================= */}
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-lnt-navy to-lnt-blue-dark border border-lnt-cyan/20 p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden">
          
          {/* Quầng sáng cực quang phát quang phía sau (Aurora Glows) */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-lnt-cyan/20 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-lnt-blue/30 blur-[120px]" />
          <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-80 h-80 rounded-full bg-lnt-blue-light/15 blur-[100px]" />

          {/* Lưới tọa độ công nghệ ẩn mờ */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--color-lnt-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-lnt-cyan) 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* ===================================================================
                CỘT TRÁI (7 CỘT): TIÊU ĐỀ & ĐOẠN DẪN DẮT CHUYỂN ĐỔI SỐ (100% NGUYÊN GỐC)
            =================================================================== */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Capsule Badge phát quang Neon */}
              <div className="tag-badge !border-lnt-cyan/30 !bg-lnt-cyan/10 !text-lnt-cyan backdrop-blur-md">
                <Sparkles size={13} className="text-lnt-cyan" />
                <span>TRANSFORMATION JOURNEY</span>
              </div>

              {/* Tiêu đề H2 lớn */}
              <h2 className="heading-hero !text-white text-balance">
                Ready to Make Your Apparel{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lnt-cyan via-lnt-blue-light to-white">
                  Production Planning Smarter?
                </span>
              </h2>

              {/* Đoạn giới thiệu 100% nguyên gốc từ người dùng */}
              <p className="text-lead !text-slate-300 max-w-xl">
                Discover how FXPRO Apparel Smart Planner can help your business improve production planning, manage capacity, and coordinate manufacturing schedules.
              </p>

              {/* Điểm nhấn công nghệ an toàn & tích hợp liền mạch */}
              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-lnt-cyan shrink-0" />
                  <span>Native FXPRO ERP & MES Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-lnt-cyan shrink-0" />
                  <span>Enterprise-Grade Planning Security</span>
                </div>
              </div>

            </div>

            {/* ===================================================================
                CỘT PHẢI (5 CỘT): KHỐI TƯƠNG TÁC KÍNH MỜ & NÚT CONTACT OUR TEAM
            =================================================================== */}
            <div className="lg:col-span-5">
              
              {/* Tấm thẻ kính mờ cao cấp (Glassmorphic Card) */}
              <div className="rounded-3xl bg-white/[0.07] backdrop-blur-xl border border-white/15 hover:border-lnt-cyan/40 hover:bg-white/[0.1] p-7 sm:p-8 shadow-2xl transition-all duration-500 space-y-5 group">
                
                {/* Phần tiêu đề mời gọi */}
                <div className="space-y-2">
                  
                  <div className="flex items-center gap-2 text-lnt-cyan text-xs font-bold uppercase tracking-[0.2em]">
                    <Headphones size={15} />
                    <span>DIRECT CONSULTATION</span>
                  </div>

                  <h3 className="heading-card !text-white">
                    Let's Explore FXPRO Smart Planner Together
                  </h3>

                  <p className="text-standard !text-slate-300">
                    Talk to our solution specialists.
                  </p>

                </div>

                {/* Nút bấm CTA Executive Pill chuẩn phong cách cao cấp */}
                <div className="pt-2">
                  <Link
                    to="/#contact"
                    className="btn-brand-primary w-full py-3.5 !bg-white !text-lnt-navy hover:!bg-surface shadow-xl group/btn"
                  >
                    <span>CONTACT OUR TEAM</span>
                    <ArrowRight size={17} className="transition-transform duration-300 group-hover/btn:translate-x-1 text-lnt-blue" />
                  </Link>
                </div>

                {/* Cam kết phản hồi nhanh chóng */}
                <div className="pt-1 text-center">
                  <span className="text-[11px] text-slate-400 tracking-wide">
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
