import React from 'react'
import image1 from '@/assets/components/industryPage/Worknote/image1.png'
import image2 from '@/assets/components/industryPage/Worknote/image2.png'
import image3 from '@/assets/components/industryPage/Worknote/image3.png'

export default function WorkNoteCapabilities() {
  return (
    <div id="capabilities" className="w-full bg-background">
      {/* =======================================================================
          PHẦN 1: 4 NỘI DUNG ĐẦU TIÊN + 1 HÌNH ẢNH (KHUNG GỌN GÀNG, SẠCH SẼ)
      ======================================================================= */}
      <section className="section-padding bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header Khối */}
          <div className="mb-12 sm:mb-16 text-center sm:text-left">
            <h2 className="heading-section">
              Key <span className="text-lnt-blue">Capabilities</span>
            </h2>

            <p className="text-lead mt-4">
              Centralized Sales Order notes, task assignment, automated reminders, and live progress tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Cột trái: 4 nội dung nguyên bản của bạn (Lưới 2 cột) */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* 1 */}
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy tracking-tight leading-snug">
                    Streamline Task Creation, Assignment & Tracking
                  </h3>
                  <p className="text-sm text-body font-normal leading-relaxed">
                    Create and assign tasks, monitor progress, and easily identify completed, pending, and ongoing activities.
                  </p>
                </div>

                {/* 2 */}
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy tracking-tight leading-snug">
                    Reduce Information Loss & Simplify Order Follow-Ups
                  </h3>
                  <p className="text-sm text-body font-normal leading-relaxed">
                    Keep all important notes, comments, updates, and observations digitally recorded against the relevant Sales Orders.
                  </p>
                </div>

                {/* 3 */}
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy tracking-tight leading-snug">
                    Enhance Communication & Collaboration
                  </h3>
                  <p className="text-sm text-body font-normal leading-relaxed">
                    Share notes, task updates, and relevant information with team members to maintain alignment throughout order execution.
                  </p>
                </div>

                {/* 4 */}
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-lnt-navy tracking-tight leading-snug">
                    Improve Accountability & Transparency
                  </h3>
                  <p className="text-sm text-body font-normal leading-relaxed">
                    Maintain visibility of task ownership, updates, and completion status, helping teams understand who is responsible for each activity.
                  </p>
                </div>

              </div>
            </div>

            {/* Cột phải: 1 hình ảnh sạch sẽ, gọn gàng, không họa tiết màu mè */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-surface">
                <img
                  src={image1}
                  alt="WorkNote Task Management"
                  className="w-full h-auto object-contain block"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =======================================================================
          PHẦN 2: 1 HÌNH ẢNH + 2 NỘI DUNG TIẾP THEO (ĐẢO CHIỀU)
      ======================================================================= */}
      <section className="section-padding bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Cột trái: 1 hình ảnh sạch sẽ */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-background">
                <img
                  src={image2}
                  alt="WorkNote Reminders and Follow-Ups"
                  className="w-full h-auto object-contain block"
                />
              </div>
            </div>

            {/* Cột phải: 2 nội dung nguyên bản của bạn */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              
              {/* 5 */}
              <div className="space-y-1.5">
                <h3 className="heading-card">
                  Automated Follow-Ups & Reminders
                </h3>
                <p className="text-standard">
                  Generate task reminders and email notifications to help users follow up on pending activities and meet important deadlines.
                </p>
              </div>

              {/* 6 */}
              <div className="space-y-1.5">
                <h3 className="heading-card">
                  Comment Capture with Follow-Up Actions
                </h3>
                <p className="text-standard">
                  Record important comments and observations and link them directly to actionable follow-up tasks.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =======================================================================
          PHẦN 3: 2 NỘI DUNG CUỐI CÙNG + 1 HÌNH ẢNH (ĐẢO CHIỀU LẠI)
      ======================================================================= */}
      <section className="section-padding bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Cột trái: 2 nội dung nguyên bản của bạn */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* 7 */}
              <div className="space-y-1.5">
                <h3 className="heading-card">
                  Real-Time Task Status Updates
                </h3>
                <p className="text-standard">
                  Monitor task progress through clear status indicators, including Pending, Ongoing, and Completed.
                </p>
              </div>

              {/* 8 */}
              <div className="space-y-1.5">
                <h3 className="heading-card">
                  Interactive Dashboards & Reports
                </h3>
                <p className="text-standard">
                  Access visual dashboards and status reports to monitor outstanding tasks, follow-up activities, and overall progress.
                </p>
              </div>

            </div>

            {/* Cột phải: 1 hình ảnh sạch sẽ */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-surface">
                <img
                  src={image3}
                  alt="WorkNote Status Updates and Reports"
                  className="w-full h-auto object-contain block"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}
