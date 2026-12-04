import React from 'react'
import { CheckCircle2, Layers, Cpu } from 'lucide-react'
// TODO: Thay bằng ảnh giao diện thực tế của phân hệ mới
import sampleScreen1 from '@/assets/components/industryPage/AI_INSIGHT/AI_Insight1.png'
import sampleScreen2 from '@/assets/components/industryPage/AI_INSIGHT/AI_Insight2.png'

export default function SmartModuleCapabilities() {
  return (
    <div id="capabilities" className="w-full bg-surface">
      {/* =======================================================================
          MỤC 01: CỘT TRÁI CHỮ (6) + CỘT PHẢI HÌNH (6)
      ======================================================================= */}
      <section className="section-padding bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header Khối chuẩn DESIGN_SYSTEM.md (căn trái trên sm:, không tag-badge, mô tả 1 dòng) */}
          <div className="mb-12 sm:mb-16 text-center sm:text-left">
            <h2 className="heading-section">
              Key <span className="text-lnt-blue">Capabilities</span>
            </h2>
            <p className="text-lead mt-4">
              TODO: Cập nhật dòng mô tả ngắn gọn cho nhóm năng lực cốt lõi của phân hệ này.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Cột trái: Nội dung */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/25 text-xs font-bold uppercase tracking-wider tabular-nums">
                <Layers size={13} className="text-lnt-blue" />
                <span>01 • CORE OPERATION MANAGEMENT</span>
              </div>

              <h3 className="heading-card sm:text-2xl">
                TODO: Tiêu đề tính năng nổi bật thứ nhất
              </h3>

              <p className="text-standard">
                TODO: Mô tả chi tiết cách chức năng này chuẩn hóa quy trình, giảm sai sót thủ công và nâng cao tốc độ vận hành trên hệ thống FXPRO.
              </p>

              <ul className="space-y-2.5 pt-1">
                {[
                  'TODO: Điểm nổi bật 1 — Đồng bộ dữ liệu thời gian thực',
                  'TODO: Điểm nổi bật 2 — Kiểm soát trạng thái & cảnh báo tự động',
                  'TODO: Điểm nổi bật 3 — Báo cáo tổng hợp trực quan theo vai trò',
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-title font-medium">
                    <CheckCircle2 size={16} className="text-lnt-blue shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột phải: Hình ảnh (object-contain không cắt/kéo dãn) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-background p-2">
                <img
                  src={sampleScreen1}
                  alt="Smart Module Capability 01"
                  className="w-full h-auto object-contain block rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          MỤC 02: ĐẢO CHIỀU SO LE — CỘT TRÁI HÌNH (6) + CỘT PHẢI CHỮ (6)
      ======================================================================= */}
      <section className="section-padding bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Cột trái: Hình ảnh */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-surface p-2">
                <img
                  src={sampleScreen2}
                  alt="Smart Module Capability 02"
                  className="w-full h-auto object-contain block rounded-xl"
                />
              </div>
            </div>

            {/* Cột phải: Nội dung */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/25 text-xs font-bold uppercase tracking-wider tabular-nums">
                <Cpu size={13} className="text-lnt-blue" />
                <span>02 • INTELLIGENT ANALYTICS &amp; CONTROL</span>
              </div>

              <h3 className="heading-card sm:text-2xl">
                TODO: Tiêu đề tính năng nổi bật thứ hai
              </h3>

              <p className="text-standard">
                TODO: Mô tả khả năng kết nối xuyên suốt, phân tích dữ liệu tức thì và hỗ trợ ra quyết định nhanh cho đội ngũ quản lý nhà máy.
              </p>

              <ul className="space-y-2.5 pt-1">
                {[
                  'TODO: Điểm nổi bật 1 — Kết nối trực tiếp dữ liệu đơn hàng & sản xuất',
                  'TODO: Điểm nổi bật 2 — Phân quyền truy cập và lịch sử thao tác rõ ràng',
                  'TODO: Điểm nổi bật 3 — Tùy biến linh hoạt theo quy trình doanh nghiệp',
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-title font-medium">
                    <CheckCircle2 size={16} className="text-lnt-blue shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
