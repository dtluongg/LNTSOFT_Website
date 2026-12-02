import React from 'react'
import {
  Sparkles,
  PackageCheck,
  Award,
  ShieldCheck,
  SearchCheck,
  BarChart3,
} from 'lucide-react'

export default function SmartQMSCapabilities() {
  // Hình ảnh minh họa chất lượng cao cho từng năng lực (có thể thay bằng ảnh nội bộ bất cứ lúc nào)
  const imgIncomingMaterial =
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=80'
  const imgVendorPerformance =
    'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80'
  const imgManufacturingQAI =
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80'
  const imgDefectTracking =
    'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=80'
  const imgQualityDashboard =
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80'

  return (
    <div id="capabilities" className="w-full bg-white relative overflow-hidden">
      {/* =======================================================================
          HEADER PHÂN HỆ
      ======================================================================= */}
      <section className="pt-20 sm:pt-24 pb-14 sm:pb-16 border-b border-slate-200/80 bg-slate-50/50 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] rounded-full bg-gradient-to-b from-sky-100/60 via-blue-50/20 to-transparent blur-[120px] -z-10" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lnt-blue shadow-xs mb-4">
            <Sparkles size={13} className="text-lnt-blue" />
            <span>Quality Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-title font-heading tracking-tight leading-tight">
            Capabilities – End-to-End Quality Control{' '}
            <span className="text-lnt-blue">Across Every Stage</span>
          </h2>
        </div>
      </section>

      {/* =======================================================================
          5 NĂNG LỰC ĐỘC LẬP VỚI 5 KIỂU KHUNG HÌNH ẢNH ĐA DẠNG:
          - Dòng 1: Màn hình công nghiệp HMI ngang rộng (Industrial Monitor)
          - Dòng 2: Khung viền đôi tỏa sáng sắc hổ phách (Dual-Layer Certification Display)
          - Dòng 3: Khung máy kiểm định quang học 4 góc thước ngắm L-brackets (Optical Scanner)
          - Dòng 4: Khung thiết bị di động dựng đứng thanh thoát (Mobile Handheld Frame)
          - Dòng 5: Màn hình góc siêu rộng có chân đế nổi (Ultrawide Executive Monitor)
          - 100% hình ảnh sạch sẽ, không đè chữ lên ảnh
      ======================================================================= */}
      <div className="divide-y divide-slate-100">

        {/* =====================================================================
            DÒNG 1: Real-Time Incoming Material Quality Control
            Thiết kế: Màn hình công nghiệp HMI ngang rộng có viền graphite & đèn LED
        ===================================================================== */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Cột chữ (5 Cột) */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-lnt-blue border border-sky-200/80 text-xs font-bold uppercase tracking-wider">
                  <PackageCheck size={14} className="text-lnt-blue" />
                  <span>Incoming Material QC</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-title font-heading tracking-tight leading-snug">
                  Real-Time Incoming Material Quality Control
                </h3>

                <p className="text-base sm:text-lg text-body leading-relaxed font-normal">
                  Digitally record and monitor incoming raw material inspection results to ensure that all materials meet defined quality standards and requirements before being released for production.
                </p>
              </div>

              {/* Khung Màn hình HMI Công nghiệp ngang rộng (7 Cột) */}
              <div className="lg:col-span-7 relative flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-sky-200/60 via-blue-100/30 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[640px] rounded-[28px] bg-slate-900 border-2 border-slate-700/80 p-3 sm:p-3.5 shadow-2xl shadow-slate-900/20 group">
                  <div className="flex items-center justify-between px-3 py-1.5 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <span className="w-2 h-2 rounded-full bg-sky-400/60" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                    </div>
                    <div className="w-10 h-1 bg-slate-800 rounded-full" />
                  </div>

                  <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[390px] rounded-2xl overflow-hidden bg-slate-950">
                    <img
                      src={imgIncomingMaterial}
                      alt="Real-Time Incoming Material Quality Control"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================================
            DÒNG 2: Vendor Performance Management
            Thiết kế: Khung viền đôi tỏa sắc cam hổ phách (Dual-Layer Display)
        ===================================================================== */}
        <section className="py-16 sm:py-20 lg:py-24 bg-slate-50/40 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Khung viền đôi sắc hổ phách (Trái 6 Cột) */}
              <div className="lg:col-span-6 order-2 lg:order-1 relative flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-amber-200/50 via-orange-100/30 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[540px] rounded-[28px] p-2 bg-gradient-to-br from-amber-400/30 via-orange-300/20 to-transparent border-2 border-amber-400/40 shadow-2xl shadow-amber-500/10 group">
                  <div className="rounded-[22px] bg-slate-900 p-2 sm:p-2.5 border border-slate-800">
                    <div className="flex items-center justify-between px-2.5 py-1 mb-1.5 border-b border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/40" />
                      </div>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[350px] rounded-xl overflow-hidden bg-slate-950">
                      <img
                        src={imgVendorPerformance}
                        alt="Vendor Performance Management"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Cột chữ (Phải 6 Cột) */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-600 border border-amber-200/80 text-xs font-bold uppercase tracking-wider">
                  <Award size={14} className="text-amber-600" />
                  <span>Vendor Management</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-title font-heading tracking-tight leading-snug">
                  Vendor Performance Management
                </h3>

                <div className="space-y-4 text-base sm:text-lg text-body leading-relaxed font-normal">
                  <p>
                    Evaluate and monitor vendor performance based on incoming material inspection results. Automatically maintain and update vendor ratings and manage vendor certifications to assess vendor reliability, quality consistency, and overall performance.
                  </p>
                  <p>
                    Link vendor certification codes to Purchase Orders (POs) to ensure traceability, support vendor verification, and facilitate informed vendor selection for future purchases.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================================
            DÒNG 3: Manufacturing Quality Assurance Inspection (QAI)
            Thiết kế: Khung máy kiểm định quang học với 4 góc thước ngắm L-brackets
        ===================================================================== */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Cột chữ (Trái 6 Cột) */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/80 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>Quality Assurance Inspection</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-title font-heading tracking-tight leading-snug">
                  Manufacturing Quality Assurance Inspection (QAI)
                </h3>

                <p className="text-base sm:text-lg text-body leading-relaxed font-normal">
                  Capture real-time inspection results throughout the manufacturing process to identify defects and prevent quality issues from progressing. Manage QAI audit activities, record inspection findings, evaluate product quality against defined acceptance criteria, and generate alerts when quality standards are not met.
                </p>
              </div>

              {/* Khung Máy Kiểm Định Quang Học có Thước ngắm 4 góc (Phải 6 Cột) */}
              <div className="lg:col-span-6 relative flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-emerald-200/50 via-teal-100/30 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[540px] rounded-[28px] bg-slate-900 border-2 border-emerald-500/40 p-3 sm:p-3.5 shadow-2xl shadow-emerald-500/10 group">
                  {/* 4 góc thước ngắm quang học */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400 pointer-events-none" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400 pointer-events-none" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400 pointer-events-none" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400 pointer-events-none" />

                  <div className="flex items-center justify-between px-3 py-1 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <div className="w-16 h-1 bg-slate-800 rounded-full" />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-xs border border-emerald-400/80" />
                    </div>
                  </div>

                  <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[350px] rounded-xl overflow-hidden bg-slate-950">
                    <img
                      src={imgManufacturingQAI}
                      alt="Manufacturing Quality Assurance Inspection (QAI)"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================================
            DÒNG 4: Defect Tracking & Analysis
            Thiết kế: Khung thiết bị di động Smartphone DỰNG ĐỨNG thanh thoát
        ===================================================================== */}
        <section className="py-16 sm:py-20 lg:py-24 bg-slate-50/40 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Khung Smartphone Dựng đứng (Trái 5 Cột) */}
              <div className="lg:col-span-5 order-2 lg:order-1 relative flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-indigo-200/50 via-purple-100/30 to-transparent blur-[85px] -z-10" />

                <div className="relative w-[210px] sm:w-[240px] rounded-[44px] bg-slate-950 p-2.5 shadow-2xl shadow-indigo-500/20 border-[3.5px] border-slate-700/80 ring-1 ring-slate-800 group">
                  <div className="w-16 h-3.5 bg-black rounded-full mx-auto mb-2 flex items-center justify-end px-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/80" />
                  </div>

                  <div className="w-full h-[320px] sm:h-[370px] rounded-[32px] overflow-hidden bg-slate-900">
                    <img
                      src={imgDefectTracking}
                      alt="Defect Tracking & Analysis"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Cột chữ (Phải 7 Cột) */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200/80 text-xs font-bold uppercase tracking-wider">
                  <SearchCheck size={14} className="text-indigo-600" />
                  <span>Defect Tracking</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-title font-heading tracking-tight leading-snug">
                  Defect Tracking & Analysis
                </h3>

                <div className="space-y-4 text-base sm:text-lg text-body leading-relaxed font-normal">
                  <p>
                    Record detailed defect information, classify defect categories, monitor defect frequency, and identify recurring quality issues to support effective investigation and resolution.
                  </p>
                  <p>
                    Manage quality issues by assigning corrective actions, tracking responsible personnel, monitoring resolution progress, and preventing recurring defects.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================================
            DÒNG 5: Real-Time Quality Status Monitoring Reports, Inquiries & Dashboards
            Thiết kế: Màn hình góc siêu rộng (Ultrawide Cockpit) có chân đế nổi
        ===================================================================== */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Cột chữ (Trái 5 Cột) */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-lnt-blue border border-sky-200/80 text-xs font-bold uppercase tracking-wider">
                  <BarChart3 size={14} className="text-lnt-blue" />
                  <span>Quality Analytics</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-title font-heading tracking-tight leading-snug">
                  Real-Time Quality Status Monitoring Reports, Inquiries & Dashboards
                </h3>

                <div className="space-y-4 text-base sm:text-lg text-body leading-relaxed font-normal">
                  <p>
                    Monitor inspection results, defect trends, rejection rates, and overall quality performance through centralized dashboards and reports.
                  </p>
                  <p>
                    Generate comprehensive quality reports and analyze inspection results, defect patterns, and performance trends to support informed decision-making and continuous quality improvement.
                  </p>
                </div>
              </div>

              {/* Khung Màn hình Ultrawide Cockpit có chân đế nổi (Phải 7 Cột) */}
              <div className="lg:col-span-7 relative flex flex-col items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-sky-200/50 via-cyan-100/30 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[640px] rounded-[28px] bg-slate-900 border-2 border-sky-500/40 p-3 sm:p-3.5 shadow-2xl shadow-sky-500/10 group">
                  <div className="flex items-center justify-between px-3 py-1 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                    </div>
                    <div className="w-12 h-1 bg-slate-800 rounded-full" />
                  </div>

                  <div className="relative w-full h-[280px] sm:h-[350px] lg:h-[380px] rounded-xl overflow-hidden bg-slate-950">
                    <img
                      src={imgQualityDashboard}
                      alt="Real-Time Quality Status Monitoring Reports, Inquiries & Dashboards"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                    />
                  </div>
                </div>

                {/* Chân đế màn hình nổi sang trọng */}
                <div className="w-24 sm:w-28 h-3 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-lg border-x border-b border-slate-600/80 shadow-md" />
                <div className="w-36 sm:w-44 h-1.5 bg-slate-800 rounded-full shadow-sm -mt-0.5" />
              </div>

            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
