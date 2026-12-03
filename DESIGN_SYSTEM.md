# LNTBoost / FXPRO Apparel Suite — Design System & UI Architecture Guide

Tài liệu này tổng hợp toàn bộ quy chuẩn về **design tokens, typography, bố cục section, template component và nguyên tắc mở rộng** đang được áp dụng thống nhất cho hệ thống trang giải pháp (đặc biệt là 6 phân hệ thuộc bộ **Apparel ERP & MES Solution**).

---

## 1. Cấu trúc Style & Design Tokens

File gốc nạp style theo thứ tự tại [src/index.css](src/index.css):
1. `@import "tailwindcss";`
2. `./styles/token.css` — Biến theme & màu thương hiệu
3. `./styles/base.css` — Quy tắc nền tảng HTML/Body/Heading
4. `./styles/components.css` — Class component dùng chung

### 1.1. Typography & Font chữ
Định nghĩa trong [src/styles/token.css](src/styles/token.css) và [src/styles/base.css](src/styles/base.css):
- **Font duy nhất toàn site:** `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` (`--font-sans` và `--font-heading`).
- **Base:** `html { font-size: 16px; scroll-behavior: smooth; }`
- **Heading mặc định (`h1..h6`):** `font-family: var(--font-heading); letter-spacing: -0.02em; font-weight: 700;`
- **Quy tắc bắt buộc:**
  - **Không dùng `font-mono`**.
  - **Không dùng `font-black`** (dùng `font-bold`).
  - **Không lặp `font-heading`** trên thẻ `h1..h6` hoặc các class `.heading-*`.
  - Dùng `tabular-nums` cho mọi số thứ tự (`01`, `Step 01`, `1/6`, tỷ lệ `%`) để thẳng hàng.
  - Khi chuẩn hóa kích thước, nếu size thiết kế gốc nhỏ hơn thì ưu tiên giữ size gọn/nhỏ hơn.

### 1.2. Hệ thống Class Chuẩn ([src/styles/components.css](src/styles/components.css))
| Class | Định nghĩa | Mục đích sử dụng |
| --- | --- | --- |
| `.section-padding` | `py-12 sm:py-16 lg:py-20` | Khoảng đệm dọc chuẩn cho mọi `<section>` nội dung |
| `.section-hero` | `pt-24 pb-12 sm:pt-28 sm:pb-16` | Khoảng đệm cho Hero section |
| `.heading-hero` | `text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.18] tracking-tight text-lnt-navy` | Tiêu đề chính `h1` của trang và `h2` trong Final CTA |
| `.heading-section` | `text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-lnt-navy` | Tiêu đề `h2` đầu mỗi section (`Capabilities`, `Workflow`, `Benefits`) |
| `.heading-card` | `text-lg sm:text-xl font-bold leading-snug tracking-tight text-lnt-navy` | Tiêu đề `h3` trong thẻ carousel, capability hoặc card CTA |
| `.text-lead` | `text-sm sm:text-base font-normal leading-relaxed text-body-muted` | Đoạn mô tả dẫn dắt ngay dưới tiêu đề section |
| `.text-standard` | `text-sm sm:text-[15px] font-normal leading-relaxed text-body` | Văn bản nội dung chính trong section / capability |
| `.tag-badge` | `inline-flex items-center gap-2 rounded-full border border-lnt-blue/20 bg-lnt-blue/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-lnt-blue` | Nhãn badge đặc biệt (ví dụ badge trong Final CTA nền tối) |
| `.btn-brand-primary` | Pill xanh thương hiệu `bg-lnt-blue`, chữ trắng, hover nâng nhẹ | Nút CTA chính |
| `.btn-secondary-pill` | Pill nền trắng, viền `slate-300`, hover viền/chữ `lnt-blue` | Nút CTA phụ |
| `.card-surface` | `rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs` | Khung thẻ bề mặt chuẩn |
| `custom-scrollbar` | Thanh cuộn mảnh 5px bo tròn | Sơ đồ ngang có cuộn ngang (ví dụ `AISuiteWorkflow`, `AIInsightWorkflow`) |

### 1.3. Hệ thống Màu sắc (Tokens)
Luôn ưu tiên sử dụng token trong [src/styles/token.css](src/styles/token.css) thay cho mã hex cứng:
- **Nền & Chữ cơ bản:** `bg-background` (`#ffffff`), `bg-surface` (`#f8fafc`), `text-title` (`#121212`), `text-body` (`#475569`), `text-body-muted` (`#64748b`).
- **Thương hiệu:** `lnt-navy` (`#15194f`), `lnt-navy-mid` (`#0f2b66`), `lnt-blue-dark` (`#163d91`), `lnt-blue` (`#087bc1`), `lnt-blue-hover` (`#0769a6`), `lnt-blue-light` (`#24a6d8`), `lnt-cyan` (`#38bde8`).
- **Nhấn ngữ nghĩa theo loại thẻ/trạng thái:** dùng thang `sky`/`lnt-blue`, `amber`, `emerald`, `indigo`, `cyan`, `rose`, `purple` cho các pill trạng thái hoặc thẻ phân loại trong `Benefits` và `Capabilities`.

---

## 2. Nguyên tắc Bố cục & Header Section

1. **Container chuẩn:** `mx-auto max-w-7xl px-6 lg:px-8` cho tất cả các section (tránh trộn `max-w-[1440px]` hay `max-w-[1400px]`).
2. **Chuyển tiếp giữa các section:**
   - Xen kẽ mượt mà `bg-background` và `bg-surface` qua từng section liên tiếp.
   - **Không dùng đường kẻ chia cắt** (`border-b`, `border-t`, `divide-y`) giữa các section.
3. **Header chuẩn của mọi section nội dung (`Capabilities`, `Workflow`, `Key Business Benefits`):**
   - Áp dụng đồng nhất theo mẫu [AIInsightCapabilities.tsx](src/components/viewOfIndustryPage_AIINSIGHT/AIInsightCapabilities.tsx):
     - Căn giữa trên mobile, **căn trái trên tablet/desktop**: `mb-12 sm:mb-16 text-center sm:text-left`.
     - **Bỏ hoàn toàn thẻ `.tag-badge`** phía trên tiêu đề `h2` của section.
     - **Không giới hạn `max-w-3xl`** quanh `h2` hoặc `<p>` để tiêu đề và mô tả ngắn hiển thị gọn trên 1 dòng trong khung `max-w-7xl`.
     - Gộp header vào đầu section nội dung đầu tiên (không tạo một `<section>` riêng chỉ chứa mỗi header).
   - **Mẫu code chuẩn:**
     ```tsx
     <div className="mb-12 sm:mb-16 text-center sm:text-left">
       <h2 className="heading-section">
         Tiêu đề chính <span className="text-lnt-blue">Điểm nhấn</span>
       </h2>
       <p className="text-lead mt-4">
         Dòng mô tả ngắn gọn của mục (nên súc tích để gọn 1 dòng trên desktop).
       </p>
     </div>
     ```

---

## 3. Kiến trúc 6 Tầng của Một Trang Phân hệ (Page Blueprint)

Mỗi trang phân hệ Apparel Suite (`/industry/ai-suite`, `/industry/smart-planner`, `/industry/smart-factory`, `/industry/smart-qms`, `/industry/ai-insight`, `/industry/worknote`) gồm đúng 6 thành phần theo thứ tự:

### Tầng 1: Suite Navigator — [ApparelSuiteNav.tsx](src/components/common/ApparelSuiteNav.tsx)
- Breadcrumb định danh (`Home > Industry Solutions > Apparel ERP & MES Solution`) kèm 6 pill chuyển nhanh giữa các phân hệ.

### Tầng 2: Hero / Introduce — [IndustryHeroTemplate.tsx](src/components/common/IndustryHeroTemplate.tsx)
- **Dùng 1 template chung duy nhất** cho cả 6 trang.
- Cấu trúc gồm: Branding header (`FXPRO | {brandCategory}`), `h1.heading-hero`, `tagline`, `description` (`.text-standard`), 4 icon tính năng tròn xếp ngang và 2 nút CTA (`.btn-brand-primary`, `.btn-secondary-pill`).
- Route nội bộ bắt đầu bằng `/` (ví dụ `/#contact`) dùng `<Link>` của `react-router-dom`; anchor nội trang (`#capabilities`) dùng `<a href>`.
- Nền phải là ảnh banner thực tế phủ fade gradient `var(--color-background)` từ trái sang phải, kết hợp vòng quỹ đạo và sóng thương hiệu dưới góc trái.

### Tầng 3: Capabilities — Chuẩn 6 cột chữ / 6 cột hình
- **Bố cục cột chuẩn:** Lưới `grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center` với **6 cột chữ (`lg:col-span-6`)** và **6 cột khung hình (`lg:col-span-6`)**, đảo chiều so le trái/phải qua từng mục (`order-1 lg:order-2` / `order-2 lg:order-1`).
- **Format thẻ tag của từng mục con:** Dùng pill đánh số theo chuẩn **AI SUITE**:
  ```tsx
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lnt-blue/10 text-lnt-blue border border-lnt-blue/25 text-xs font-bold uppercase tracking-wider tabular-nums">
    <Icon size={13} className="text-lnt-blue" />
    <span>01 • TÊN MỤC</span>
  </div>
  ```
- **Giữ bản sắc khung hình riêng theo tính chất từng trang:**
  - `AIInsight`: Cửa sổ ứng dụng kiểu macOS + số watermark mờ (`01..04`) ở cột chữ.
  - `AISuite`: 2 ảnh lồng ghép đối chiếu **Tài liệu nguồn → Màn hình FXPRO** + mục `Key Benefits:`.
  - `SmartFactory` & `SmartQMS`: 5 khung thiết bị trực quan theo ngữ cảnh (HMI monitor, dual amber alert, optical L-bracket scanner, upright smartphone, ultrawide cockpit).
  - `SmartPlanner`: Khung laptop workstation kèm lưới điểm nhấn / `Key Functions:`.
  - `WorkNote`: Khung ảnh bo góc tối giản, sạch sẽ kèm các khối nội dung ngắn gọn.

### Tầng 4: Workflow — Chuẩn hóa theo 3 mẫu theo bản chất quy trình
| Mẫu Template | Áp dụng cho | Đặc điểm thiết kế |
| --- | --- | --- |
| **Mẫu 1: Trục ngang 4 bước so le** | `AISuiteWorkflow`, `AIInsightWorkflow` | Dành cho quy trình tuần tự **4 bước**. 4 trạm xen kẽ trên/dưới trục ngang nối bằng chấm phát quang, có số watermark lớn phía sau. |
| **Mẫu 2: Stepper + Carousel tâm điểm** | `SmartFactoryWorkflow` (5 bước), `SmartQMSWorkflow` & `WorkNoteWorkflow` (6 bước qua [WorkflowCarouselTemplate.tsx](src/components/common/WorkflowCarouselTemplate.tsx)) | Dành cho quy trình nhiều bước (**5–6 bước**) có tính chất vận hành liên tục / vòng lặp khép kín (`Closed-Loop`). Gồm thanh stepper chọn nhanh phía trên, carousel 3D thẻ tâm điểm ở giữa và banner vòng lặp ở đáy. |
| **Mẫu 3: Mindmap 2 tầng phi tuyến tính** | `SmartPlannerWorkflow` | Giữ riêng cho quy trình lập kế hoạch **không đi theo 1 chiều tuyến tính** (`Sales/Forecast Inquiry` → `Capacity Plan` ↔ `Plant Allocation / Order Confirmation` → `Detail Plan` → `5 Output Deliverables`), kèm timeline dọc trên mobile. |

### Tầng 5: Key Business Benefits — Chuẩn hóa theo số lượng Key
| Nhóm số lượng | Mẫu thiết kế | Áp dụng cho | Đặc điểm |
| --- | --- | --- | --- |
| **Đúng 6 key** | **Vòng tròn quỹ đạo (Orbital Hub)** | `AIInsightBenefits`, `AISuiteBenefits`, `SmartFactoryBenefits` | 1 quả cầu hạt nhân ở trung tâm (`FXPRO AI Core` / `FXPRO AI Insight` / `Smart Factory`) + 3 hàng đối xứng cánh trái (`01..03`) & cánh phải (`04..06`) có đường nối phát sáng khi hover; mobile tự chuyển sang grid `1/2` cột. |
| **Hơn 6 key (7–8 key)** | **Lưới 4 cột chuẩn** | `SmartPlannerBenefits` (7 key), `SmartQMSBenefits` (8 key), `WorkNoteBenefits` (8 key) | `grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`. Mỗi thẻ có nền pastel riêng (`bg-*-50/50`), số thứ tự `01..08` (`tabular-nums`) góc trái, icon khung trắng `bg-background` góc phải, tiêu đề `text-sm sm:text-base font-bold text-lnt-navy` và mô tả `text-xs sm:text-sm text-body`. |

### Tầng 6: Final CTA — Executive Aurora Portal (`*Final.tsx`)
- Cấu trúc thống nhất trên tất cả 6 trang:
  - Khối bo góc `rounded-3xl` nền gradient tối `from-slate-950 via-lnt-navy to-lnt-blue-dark`, viền `border-lnt-cyan/20`, lưới tọa độ mờ `var(--color-lnt-cyan)` và các quầng sáng aurora.
  - **Cột trái (7 cột):** `.tag-badge` tông cyan nền tối, tiêu đề `.heading-hero !text-white`, đoạn dẫn `.text-lead !text-slate-300` (hoặc `.text-standard`), 2 dòng nhấn tích hợp + bảo mật với icon `text-lnt-cyan`.
  - **Cột phải (5 cột):** Thẻ kính mờ (`bg-white/[0.07] backdrop-blur-xl`), nhãn `DIRECT CONSULTATION` / `EXPERIENCE LIVE SYSTEM`, tiêu đề `.heading-card !text-white`, nút CTA `<Link to="/#contact">` dùng `.btn-brand-primary !bg-white !text-lnt-navy`.

---

## 4. Danh mục File & Quy ước Kỹ thuật Khi Phát triển Mới

### 4.1. Cấu trúc thư mục mỗi trang phân hệ
Mỗi trang đặt trong `src/components/viewOfIndustryPage_<TenTrang>/` với đủ bộ file:
- `index.ts` — Barrel export các component của trang
- `<Name>Page.tsx` — Shell trang (`min-h-screen bg-background`, `useEffect` scroll to top, render `ApparelSuiteNav` + 5 section)
- `<Name>Introduce.tsx` — Truyền props cấu hình vào `IndustryHeroTemplate`
- `<Name>Capabilities.tsx` — Header căn trái + danh sách mục 6–6 so le
- `<Name>Workflow.tsx` — Chọn 1 trong 3 mẫu (`4 bước so le`, `WorkflowCarouselTemplate`, hoặc `Mindmap 2 tầng`)
- `<Name>Benefits.tsx` — Chọn `Vòng tròn quỹ đạo` (6 key) hoặc `Lưới 4 cột` (> 6 key)
- `<Name>Final.tsx` — Khối Executive Aurora Portal với `<Link to="/#contact">`

### 4.2. Checklist kiểm tra trước khi hoàn thành tính năng mới
1. **Import TypeScript trong Vite ESM:** Luôn dùng `import { type TenType }` cho interface/type khi import cùng component (ví dụ `type WorkflowCarouselStep`).
2. **Điều hướng SPA:** Link tới route khác (như `/#contact`, `/industry`) phải dùng `<Link to="...">` từ `react-router-dom`, không dùng `<a href="#contact">` ở trang con.
3. **Font & Màu:** Không còn `font-mono`, `font-black`, không lạm dụng `font-heading` thừa, không mã màu `#087bc1` / `#091129` cứng khi đã có token trong `token.css`.
4. **Spacing & Divider:** Dùng `.section-padding`, `max-w-7xl px-6 lg:px-8`, xen kẽ `bg-background` / `bg-surface`, không để đường kẻ `border-b`/`border-t` cắt ngang giữa các section.
5. **Tiêu đề Section:** Căn trái trên `sm:`, bỏ `.tag-badge`, bỏ `max-w-3xl` bọc quanh `h2` và `<p>`, có mô tả ngắn `.text-lead mt-4` đồng đều.
