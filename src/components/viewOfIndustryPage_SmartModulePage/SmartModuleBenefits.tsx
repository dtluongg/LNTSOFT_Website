import React from 'react'
import {
  Zap,
  ShieldCheck,
  TrendingUp,
  Layers,
  Clock,
  CheckCircle2,
  Eye,
  BarChart3,
} from 'lucide-react'

export default function SmartModuleBenefits() {
  // TODO: Chỉnh sửa 8 lợi ích cốt lõi (chuẩn lưới 4 cột x 2 hàng)
  const benefits = [
    {
      num: '01',
      title: 'Operational Efficiency',
      desc: 'TODO: Mô tả ngắn gọn lợi ích về tốc độ xử lý và giảm thao tác thủ công.',
      icon: Zap,
      colorBadge: 'bg-sky-500 text-white shadow-xs',
      bgCard: 'bg-sky-50/60 border-sky-200/80 hover:border-sky-400 hover:shadow-md',
    },
    {
      num: '02',
      title: 'Full Traceability',
      desc: 'TODO: Mô tả ngắn gọn lợi ích về truy xuất lịch sử và dữ liệu xuyên suốt.',
      icon: Layers,
      colorBadge: 'bg-amber-500 text-white shadow-xs',
      bgCard: 'bg-amber-50/50 border-amber-200/80 hover:border-amber-400 hover:shadow-md',
    },
    {
      num: '03',
      title: 'Real-Time Visibility',
      desc: 'TODO: Mô tả ngắn gọn lợi ích về theo dõi tiến độ theo thời gian thực.',
      icon: Eye,
      colorBadge: 'bg-emerald-600 text-white shadow-xs',
      bgCard: 'bg-emerald-50/50 border-emerald-200/80 hover:border-emerald-400 hover:shadow-md',
    },
    {
      num: '04',
      title: 'Error Reduction',
      desc: 'TODO: Mô tả ngắn gọn lợi ích về kiểm tra tự động và giảm sai sót.',
      icon: CheckCircle2,
      colorBadge: 'bg-blue-600 text-white shadow-xs',
      bgCard: 'bg-blue-50/50 border-blue-200/80 hover:border-blue-400 hover:shadow-md',
    },
    {
      num: '05',
      title: 'Faster Turnaround',
      desc: 'TODO: Mô tả ngắn gọn lợi ích về rút ngắn thời gian phản hồi và bàn giao.',
      icon: Clock,
      colorBadge: 'bg-indigo-600 text-white shadow-xs',
      bgCard: 'bg-indigo-50/50 border-indigo-200/80 hover:border-indigo-400 hover:shadow-md',
    },
    {
      num: '06',
      title: 'Scalable Architecture',
      desc: 'TODO: Mô tả ngắn gọn khả năng mở rộng linh hoạt theo quy mô nhà máy.',
      icon: TrendingUp,
      colorBadge: 'bg-cyan-600 text-white shadow-xs',
      bgCard: 'bg-cyan-50/50 border-cyan-200/80 hover:border-cyan-400 hover:shadow-md',
    },
    {
      num: '07',
      title: 'Audit & Compliance',
      desc: 'TODO: Mô tả ngắn gọn việc lưu trữ chứng từ chuẩn phục vụ kiểm tra.',
      icon: ShieldCheck,
      colorBadge: 'bg-rose-500 text-white shadow-xs',
      bgCard: 'bg-rose-50/50 border-rose-200/80 hover:border-rose-400 hover:shadow-md',
    },
    {
      num: '08',
      title: 'Data-Driven Decisions',
      desc: 'TODO: Mô tả ngắn gọn báo cáo KPI hỗ trợ ban lãnh đạo ra quyết định.',
      icon: BarChart3,
      colorBadge: 'bg-purple-600 text-white shadow-xs',
      bgCard: 'bg-purple-50/50 border-purple-200/80 hover:border-purple-400 hover:shadow-md',
    },
  ]

  return (
    <section id="business-benefits" className="section-padding relative w-full bg-background overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] bg-gradient-to-r from-lnt-cyan/15 via-lnt-blue/10 to-lnt-cyan/15 blur-[130px] -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="heading-section">
            Key Business <span className="text-lnt-blue">Benefits</span>
          </h2>
          <p className="text-lead mt-4">
            TODO: Cập nhật mô tả tổng kết các giá trị kinh doanh mang lại cho doanh nghiệp may mặc.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className={`rounded-2xl p-6 border transition-all duration-300 relative group flex flex-col justify-between ${item.bgCard}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums ${item.colorBadge}`}>
                      {item.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-background border border-slate-200/90 shadow-2xs flex items-center justify-center text-lnt-navy group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy mb-2 leading-snug tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-body font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
