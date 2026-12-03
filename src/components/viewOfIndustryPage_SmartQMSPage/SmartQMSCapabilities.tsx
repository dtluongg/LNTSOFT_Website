import React from 'react'
import {
  PackageCheck,
  Award,
  ShieldCheck,
  SearchCheck,
  BarChart3,
} from 'lucide-react'
import image1 from '@/assets/components/industryPage/Smart_QMS/image1.png'
import image2 from '@/assets/components/industryPage/Smart_QMS/image2.png'
import image3 from '@/assets/components/industryPage/Smart_QMS/image3.png'
import image4 from '@/assets/components/industryPage/Smart_QMS/image4.png'
import image5 from '@/assets/components/industryPage/Smart_QMS/image5.png'

export default function SmartQMSCapabilities() {
  // Hình ảnh minh họa chất lượng cao cho từng năng lực (có thể thay bằng ảnh nội bộ bất cứ lúc nào)
  const imgIncomingMaterial = image1
  const imgVendorPerformance = image2
  const imgManufacturingQAI = image3
  const imgDefectTracking = image4
  const imgQualityDashboard = image5

  return (
    <div id="capabilities" className="w-full bg-background relative overflow-hidden">
      <div>

        {/* =====================================================================
            DÒNG 1: Real-Time Incoming Material Quality Control
            Thiết kế: Màn hình công nghiệp HMI ngang rộng có viền graphite & đèn LED
        ===================================================================== */}
        <section className="section-padding bg-background relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {/* Header Khối */}
            <div className="mb-12 sm:mb-16 text-center sm:text-left">
              <h2 className="heading-section">
                Capabilities – End-to-End Quality Control{' '}
                <span className="text-lnt-blue">Across Every Stage</span>
              </h2>

              <p className="text-lead mt-4">
                End-to-end incoming QC, vendor ratings, QAI audits, defect tracking, and live dashboards.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

              {/* Cột chữ (6 Cột) */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/25 text-xs font-bold uppercase tracking-wider tabular-nums">
                  <PackageCheck size={14} className="text-lnt-blue" />
                  <span>01 • Incoming Material QC</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-lnt-navy tracking-tight leading-snug">
                  Real-Time Incoming Material Quality Control
                </h3>

                <p className="text-standard">
                  Digitally record and monitor incoming raw material inspection results to ensure that all materials meet defined quality standards and requirements before being released for production.
                </p>
              </div>

              {/* Khung Màn hình HMI Công nghiệp ngang rộng (6 Cột) */}
              {/* <div className="lg:col-span-6 relative flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-lnt-cyan/25 via-lnt-blue/15 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[640px] rounded-[28px] bg-slate-900 border-2 border-slate-700/80 p-3 sm:p-3.5 shadow-2xl shadow-slate-900/20 group">
                  <div className="flex items-center justify-between px-3 py-1.5 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <span className="w-2 h-2 rounded-full bg-lnt-cyan/60" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                    </div>
                    <div className="w-10 h-1 bg-slate-800 rounded-full" />
                  </div>

                  <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950">
                    <img
                      src={imgIncomingMaterial}
                      alt="Real-Time Incoming Material Quality Control"
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                </div>
              </div> */}

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-surface">
                  <img
                  src={imgIncomingMaterial}
                  alt="WorkNote Task Management"
                  className="w-full h-auto object-contain block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            DÒNG 2: Vendor Performance Management
            Thiết kế: Khung viền đôi tỏa sắc cam hổ phách (Dual-Layer Display)
        ===================================================================== */}
        <section className="section-padding bg-surface relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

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

                    <div className="relative w-full rounded-xl overflow-hidden bg-slate-950">
                      <img
                        src={imgVendorPerformance}
                        alt="Vendor Performance Management"
                        className="w-full h-auto object-contain block"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Cột chữ (Phải 6 Cột) */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 text-xs font-bold uppercase tracking-wider tabular-nums">
                  <Award size={14} className="text-amber-600" />
                  <span>02 • Vendor Management</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-lnt-navy tracking-tight leading-snug">
                  Vendor Performance Management
                </h3>

                <div className="text-standard space-y-4">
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
        <section className="section-padding bg-background relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

              {/* Cột chữ (Trái 6 Cột) */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold uppercase tracking-wider tabular-nums">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>03 • Quality Assurance Inspection</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-lnt-navy tracking-tight leading-snug">
                  Manufacturing Quality Assurance Inspection (QAI)
                </h3>

                <p className="text-standard">
                  Capture real-time inspection results throughout the manufacturing process to identify defects and prevent quality issues from progressing. Manage QAI audit activities, record inspection findings, evaluate product quality against defined acceptance criteria, and generate alerts when quality standards are not met.
                </p>
              </div>

              {/* Khung Máy Kiểm Định Quang Học có Thước ngắm 4 góc (Phải 6 Cột) */}
              {/* <div className="lg:col-span-6 relative flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-emerald-200/50 via-teal-100/30 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[540px] rounded-[28px] bg-slate-900 border-2 border-emerald-500/40 p-3 sm:p-3.5 shadow-2xl shadow-emerald-500/10 group">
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

                  <div className="relative w-full rounded-xl overflow-hidden bg-slate-950">
                    <img
                      src={imgManufacturingQAI}
                      alt="Manufacturing Quality Assurance Inspection (QAI)"
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                </div>
              </div> */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-surface">
                  <img
                  src={imgManufacturingQAI}
                  alt="WorkNote Task Management"
                  className="w-full h-auto object-contain block"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================================
            DÒNG 4: Defect Tracking & Analysis
            Thiết kế: Khung thiết bị di động Smartphone DỰNG ĐỨNG thanh thoát
        ===================================================================== */}
        <section className="section-padding bg-surface relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

              {/* Khung Smartphone Dựng đứng (Trái 6 Cột) */}
              {/* <div className="lg:col-span-6 order-2 lg:order-1 relative flex items-center justify-center">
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
              </div> */}
              <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-lnt-cyan/25 via-lnt-blue/15 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[640px] rounded-[28px] bg-slate-900 border-2 border-lnt-cyan/40 p-3 sm:p-3.5 shadow-2xl shadow-lnt-blue/10 group">
                  <div className="flex items-center justify-between px-3 py-1 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-lnt-cyan shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                    </div>
                    <div className="w-12 h-1 bg-slate-800 rounded-full" />
                  </div>

                  <div className="relative w-full rounded-xl overflow-hidden bg-slate-950">
                    <img
                      src={imgDefectTracking}
                      alt="Real-Time Quality Status Monitoring Reports, Inquiries & Dashboards"
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                </div>

                {/* Chân đế màn hình nổi sang trọng */}
                <div className="w-24 sm:w-28 h-3 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-lg border-x border-b border-slate-600/80 shadow-md" />
                <div className="w-36 sm:w-44 h-1.5 bg-slate-800 rounded-full shadow-sm -mt-0.5" />
              </div>

              {/* Cột chữ (Phải 6 Cột) */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-xs font-bold uppercase tracking-wider tabular-nums">
                  <SearchCheck size={14} className="text-indigo-600" />
                  <span>04 • Defect Tracking</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-lnt-navy tracking-tight leading-snug">
                  Defect Tracking & Analysis
                </h3>

                <div className="text-standard space-y-4">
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
        <section className="section-padding bg-background relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

              {/* Cột chữ (Trái 6 Cột) */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/25 text-xs font-bold uppercase tracking-wider tabular-nums">
                  <BarChart3 size={14} className="text-lnt-blue" />
                  <span>05 • Quality Analytics</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-lnt-navy tracking-tight leading-snug">
                  Real-Time Quality Status Monitoring Reports, Inquiries & Dashboards
                </h3>

                <div className="text-standard space-y-4">
                  <p>
                    Monitor inspection results, defect trends, rejection rates, and overall quality performance through centralized dashboards and reports.
                  </p>
                  <p>
                    Generate comprehensive quality reports and analyze inspection results, defect patterns, and performance trends to support informed decision-making and continuous quality improvement.
                  </p>
                </div>
              </div>

              {/* Khung Màn hình Ultrawide Cockpit có chân đế nổi (Phải 6 Cột) */}
              <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-lnt-cyan/25 via-lnt-blue/15 to-transparent blur-[85px] -z-10" />

                <div className="relative w-full max-w-[640px] rounded-[28px] bg-slate-900 border-2 border-lnt-cyan/40 p-3 sm:p-3.5 shadow-2xl shadow-lnt-blue/10 group">
                  <div className="flex items-center justify-between px-3 py-1 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-lnt-cyan shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                      <span className="w-2 h-2 rounded-full bg-slate-600" />
                    </div>
                    <div className="w-12 h-1 bg-slate-800 rounded-full" />
                  </div>

                  <div className="relative w-full rounded-xl overflow-hidden bg-slate-950">
                    <img
                      src={imgQualityDashboard}
                      alt="Real-Time Quality Status Monitoring Reports, Inquiries & Dashboards"
                      className="w-full h-auto object-contain block"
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
