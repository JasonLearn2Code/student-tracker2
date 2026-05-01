---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-03-core-experience
  - step-04-emotional-response
  - step-05-inspiration
  - step-06-design-system
  - step-07-defining-experience
  - step-08-visual-foundation
  - step-09-design-directions
  - step-10-user-journeys
  - step-11-component-strategy
  - step-12-ux-patterns
  - step-13-responsive-accessibility
inputDocuments:
  - prd.md
  - product-brief.md
---

# UX Design Specification student-tracker

**Author:** JASON
**Date:** 2026-04-30

---

## Executive Summary

### Project Vision

Quản lý học viên là web app giúp quản lý học viên và theo dõi hành trình học tập cho mô hình Gia đình chia sẻ — nơi chia sẻ Vốn sống Trí tuệ. Core insight: Excel + Zalo rời rạc → Centralized system.

**Unique Value Proposition:**
- Quản lý tại 1 nơi + phối hợp trên cùng 1 hệ thống
- Xem/đánh giá mọi lúc mọi nơi (laptop hoặc điện thoại)
- Dữ liệu đồng bộ, không lo nhập lộn xộn

### Target Users

| Vai trò | Mô tả | Tech level |
|---------|-------|------------|
| Admin | Người quản lý hệ thống, tạo tài khoản | Trung bình |
| Gia đình chia sẻ | Người quản lý chương trình, học viên, lịch | Trung bình |
| Người chia sẻ | Người trực tiếp dạy học viên | Trung bình |
| Kíp chăm sóc | Người chăm sóc, hỗ trợ học viên | Trung bình |

**User Context:**
- Thiết bị: Cả laptop và mobile (responsive theo yêu cầu PRD)
- Thời điểm: Trong giờ làm việc, cần truy cập nhanh khi cần

### Key Design Challenges

1. **Multi-role access** - 4 loại user với quyền khác nhau cần UI rõ ràng
2. **Complex data flows** - Lịch học, điểm danh, đánh giá liên kết phức tạp
3. **Data entry efficiency** - Import/Export Excel cần UX mượt
4. **Mobile-first scenario** - Người dùng cần dùng trên mobile khi không có laptop

### Design Opportunities

1. **Dashboard thông minh** - Tổng hợp thông tin quan trọng nhất ngay khi login
2. **Quick actions** - Thao tác nhanh cho các task thường dùng (điểm danh, đánh giá)
3. **Visual hierarchy** - Phân biệt rõ ràng giữa các section (học viên, lịch, báo cáo)

---

## Core User Experience

### Defining Experience

**Core User Action (ONE thing):**
- Điểm danh + Đánh giá học viên sau mỗi buổi học/chăm sóc

**Critical User Action:**
- Xem danh sách học viên và cập nhật trạng thái (tham gia/vắng)

**Effortless should be:**
- Login nhanh, xem lịch nhanh, điểm danh nhanh

**If we nail one interaction:**
- **Điểm danh** - vì đây là daily task chính của 80% người dùng

### Platform Strategy

| Yếu tố | Quyết định |
|--------|------------|
| Platform | Web app (responsive) |
| Primary input | Mouse + Touch (hybrid) |
| Offline | Không cần (MVP) |
| Device-specific | Camera cho import Excel (chụp file) |

### Effortless Interactions

| Nên effortless | Lý do |
|----------------|-------|
| Login nhanh | Username/password đơn giản |
| Xem lịch hôm nay | Dashboard hiển thị ngay |
| Điểm danh nhanh | 1 tap chọn present/absent |
| Xem đánh giá học viên | Pop-up hoặc slide panel |

### Critical Success Moments

| Moment | Mô tả |
|--------|-------|
| "This is better" | Khi xem được tất cả đánh giá học viên từ trước tới giờ trong 1 chỗ |
| User feels successful | Khi hoàn thành điểm danh + đánh giá xong |
| Make-or-break flow | Điểm danh sau buổi học - phải nhanh và dễ |
| First-time success | Admin setup xong, user đầu tiên login được |

### Experience Principles

1. **Quick actions first** - Các thao tác thường dùng (điểm danh, đánh giá) phải accessible trong 1 click
2. **Mobile-first for field users** - Người chia sẻ/Kíp chăm sóc dùng mobile nhiều
3. **Data at glance** - Dashboard hiển thị thông tin quan trọng nhất, không cần drill-down nhiều
4. **Confirm critical actions** - Xóa, hủy lịch cần confirmation rõ ràng

---

## Desired Emotional Response

### Primary Emotional Goals

| Mục tiêu | Mô tả |
|----------|-------|
| **Efficient & Productive** | Thay thế Excel rườm rà → làm nhanh hơn |
| **In Control** | Mọi thứ trong tầm tay, quản lý được |
| **Calm & Focused** | Không lo nhập lộn xộn, dữ liệu đồng bộ |

### Emotional Journey Mapping

| Giai đoạn | Cảm xúc mong muốn |
|-----------|-------------------|
| First use | "Rõ ràng và dễ hiểu" - nhanh hiểu cách dùng |
| Core action | "Nhanh gọn" - điểm danh trong vài click |
| After task | "Hoàn thành" - đã xong việc |
| Error state | "Được hỗ trợ" - biết phải làm gì |
| Return | "Quen thuộc" - như cũ nhưng tốt hơn |

### Micro-Emotions

| Tích cực | ←→ | Tiêu cực |
|----------|-----|----------|
| **Confidence** | ←→ | Confusion |
| **Trust** | ←→ | Skepticism |
| **Accomplishment** | ←→ | Frustration |
| **Efficiency** | ←→ | Wasted time |

**Quan trọng nhất:** Confidence + Accomplishment

### Design Implications

| Emotion | UX Design Approach |
|---------|---------------------|
| Confidence | Navigation rõ ràng, labels dễ hiểu |
| Trust | Feedback ngay sau mỗi action, không mất dữ liệu |
| Accomplishment | Progress indicators, completion messages |
| Efficiency | Minimal steps cho frequent tasks |

### Emotional Design Principles

1. **"Nhanh và gọn"** - Mọi thao tác cần ít bước nhất
2. **"Rõ ràng"** - Không ambiguous, biết下一步 là gì
3. **"Đồng bộ"** - Không lo mất dữ liệu, an tâm

---

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

| App | Điểm tốt UX | Áp dụng cho student-tracker |
|-----|-------------|------------------------------|
| **Google Sheets/Excel** | Table view quen thuộc, flexible | Danh sách học viên dạng table |
| **Zalo** | Nhanh, đơn giản, notification tốt | Navigation đơn giản |
| **Google Calendar** | Monthly/weekly view rõ ràng | Lịch trình |

### Transferable UX Patterns

| Pattern | Áp dụng cho |
|---------|-------------|
| **Quick add** - 1 tap tạo item | Tạo nhanh học viên, lịch |
| **Swipe actions** - swipe để edit/delete | Mobile: swipe để điểm danh |
| **Search + filter** - tìm nhanh | Tìm học viên, lọc lịch |
| **Pull to refresh** | Cập nhật dữ liệu |
| **Card-based UI** | Dashboard, danh sách học viên |

### Anti-Patterns to Avoid

| Tránh | Lý do |
|-------|-------|
| Quá nhiều clicks để điểm danh | User sẽ frustrated |
| Form dài khi nhập liệu | Giống Excel cũ |
| Không có confirmation khi xóa | Mất dữ liệu = bad |
| Navigation phức tạp | User không tech-savvy |

### Design Inspiration Strategy

**Áp dụng:**
- Quick add từ Notion → Thêm nhanh học viên
- Table view từ Excel → Danh sách học viên
- Calendar view từ Google → Lịch học

**Tránh:**
- Sidebar phức tạp → Keep simple
- Modal quá lớn → Use inline editing

---

## Design System Foundation

### 1.1 Design System Choice

**Chọn: Tailwind CSS**

### Rationale for Selection

1. **Tốc độ** - Timeline 1 ngày, cần development nhanh nhất
2. **Flexible** - Custom được, không rigid như MUI
3. **Responsive easy** - Utility classes sẵn cho mobile
4. **Lightweight** - Không load nặng như full component library
5. **Team size** - 1 developer, cần công cụ đơn giản

### Implementation Approach

- Sử dụng Tailwind CSS làm base styling
- Custom config cho colors, spacing
- Build reusable component classes
- Mobile-first responsive approach

### Customization Strategy

- Color palette: Clean, professional cho internal tool
- Typography: Clear, readable
- Spacing: Consistent với Tailwind utilities
- Components: Button, Input, Card, Table, Modal

---

## 2. Core User Experience

### 2.1 Defining Experience

**"Điểm danh nhanh trong 1 tap"**

- User mở app → thấy danh sách học viên hôm nay
- 1 tap chọn present/absent cho mỗi học viên
- Xong → hiện "Đã lưu" → done

### 2.2 User Mental Model

| Câu hỏi | Đáp án |
|---------|--------|
| Hiện tại giải quyết bằng gì? | Excel + Zalo |
| Kỳ vọng như thế nào? | Nhanh như Zalo, quen như Excel |
| Confusion ở đâu? | Không biết đã lưu chưa, ai đã điểm danh |
| Frustration? | Phải mở nhiều file, không sync được |

### 2.3 Success Criteria

| Tiêu chí | Mục tiêu |
|----------|----------|
| Speed | < 30 giây để điểm danh 1 nhóm 10 người |
| Feedback | Hiện ngay "Đã lưu" sau khi tap |
| Auto-save | Không cần nhấn nút "Lưu" |
| Visibility | Biết ai đã điểm danh, ai chưa |

### 2.4 Novel UX Patterns

**Established Patterns:**
- Table view (Excel) - quen thuộc
- Checkbox selection - ai cũng hiểu

**Innovations:**
- Swipe trên mobile (swipe phải = present, swipe trái = absent)
- Real-time sync - không cần refresh

### 2.5 Experience Mechanics

| Bước | Hành động | Phản hồi |
|------|-----------|----------|
| **Initiation** | Vào "Điểm danh hôm nay" | Hiện danh sách học viên |
| **Interaction** | Tap present/absent | Icon đổi màu xanh/đỏ |
| **Feedback** | Thanh progress bar fill | "8/10 đã điểm danh" |
| **Completion** | Tất cả đã điểm danh | "Hoàn thành!" toast |

---

## Visual Design Foundation

### Color System - Phong cách Hoa Sen

**Phong cách:** Thanh tịnh, văn minh, bình an, tin cậy

| Màu | Ý nghĩa | Hex | Áp dụng |
|-----|---------|-----|---------|
| **Sen trắng** (Lotus White) | Thanh tịnh, thuần khiết | #FEF7F7 | Background, cards |
| **Sen hồng** (Lotus Pink) | Tinh tế, văn minh | #E8B4B8 | Accent, highlights |
| **Xanh thiên thanh** (Soft Blue) | Tin cậy, bình an | #5B9BD5 | Primary buttons, links |
| **Xanh trà** (Sage Green) | Tự nhiên, an lành | #8FA998 | Success states, nature |
| **Vàng nhạt** (Soft Gold) | Trang nhã, văn minh | #D4C4A8 | Icons, decorations |
| **Xám ấm** (Warm Gray) | Neutral, mềm mại | #6B6B6B | Body text |
| **Đen nhạt** (Soft Black) | Headings | #2D3748 | Headings |

### Typography System

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Inter | 28px | Bold (700) |
| H2 | Inter | 24px | Semi-bold (600) |
| H3 | Inter | 20px | Semi-bold (600) |
| Body | Inter | 16px | Regular (400) |
| Small | Inter | 14px | Regular (400) |
| Caption | Inter | 12px | Regular (400) |

**Font:** Inter (Google Fonts) - Clean, readable, modern

### Spacing & Layout Foundation

| Element | Giá trị |
|---------|---------|
| Base unit | 4px (Tailwind default) |
| Container max-width | 1280px |
| Card padding | 16px / 24px |
| Section spacing | 32px / 48px |
| Grid | 12-column |

### Accessibility Considerations

- **WCAG 2.1 AA** compliant
- **Contrast ratio** ≥ 4.5:1 cho text
- **Focus states** rõ ràng cho keyboard navigation
- **Touch targets** ≥ 44px trên mobile

---

## Design Direction Decision

### Design Directions Explored

| Option | Tên | Đặc điểm |
|--------|-----|----------|
| 1 | **Minimalist Lotus** | Nhiều khoảng trắng, focus content, top nav đơn giản |
| 2 | Card-Based Flow | Cards xếp lưới, bottom nav cho mobile |
| 3 | Dashboard Focus | Dense, nhiều thông tin, sidebar |

### Chosen Direction

**Option 1: Minimalist Lotus (Thanh tịnh)**

### Design Rationale

1. **Phù hợp cảm xúc** - Nhiều khoảng trắng tạo cảm giác thanh tịnh, bình an
2. **Mobile-friendly** - Top nav đơn giản, dễ sử dụng trên cả mobile và desktop
3. **Content-first** - Focus vào nội dung, không cluttered
4. **Hoa Sen palette** - Màu sắc nhẹ nhàng, không gò bó

### Implementation Approach

- Layout: Nhiều whitespace, content centered
- Navigation: Top nav với 4-5 items chính (Dashboard, Học viên, Lịch, Báo cáo, Cài đặt)
- Cards: Viền nhẹ, background trắng, shadow tối thiểu
- Responsive: Single column trên mobile, multi-column trên desktop

---

## User Journey Flows

### Critical Journeys from PRD

| # | Journey | Quan trọng |
|---|---------|------------|
| 19-23 | Điểm danh + Đánh giá | ⭐ **Core** |
| 7-12 | Quản lý học viên | ⭐ Cao |
| 13-14 | Quản lý lịch học | ⭐ Cao |
| 24-26 | Báo cáo | Trung bình |

### Core Journey: Điểm Danh + Đánh Giá

```mermaid
graph TD
    A[Bắt đầu: Vào Dashboard] --> B{Có lịch hôm nay?}
    B -->|Không| C[Hiện thông báo không có lịch]
    B -->|Có| D[Hiện danh sách học viên]
    D --> E[Chọn học viên]
    E --> F{Tap Present/Absent}
    F -->|Present| G[✅ Icon xanh]
    F -->|Absent| H[❌ Icon đỏ + nhập lý do]
    G --> I{Admin xác nhận?}
    H --> I
    I -->|Có| J[Lưu vào DB]
    I -->|Không| E
    J --> K[Toast: Đã lưu]
    K --> L[Đánh giá: Người chia sẻ]
    L --> M[Chọn mức đánh giá]
    M --> N[Nhận xét thêm]
    N --> O[Save đánh giá]
    O --> P[Kíp chăm sóc xem được]
```

### Journey: Quản lý Học viên

```mermaid
graph LR
    A[Danh sách HV] --> B[Tìm kiếm/Lọc]
    B --> C[Thêm mới]
    C --> D[Nhập thông tin]
    D --> E[Chọn nhóm học]
    E --> F[Gán Kíp chăm sóc]
    F --> G[Save → Danh sách]
    A --> H[Click tên HV]
    H --> I[Xem chi tiết]
    I --> J[Sửa / Xóa]
```

### Journey Patterns

| Pattern | Áp dụng cho |
|---------|-------------|
| **Tap-to-toggle** | Điểm danh, đánh giá |
| **Auto-save** | Mọi form |
| **Progress indicator** | Multi-step flows |
| **Confirmation** | Xóa, hủy |
| **Search + filter** | Danh sách học viên, lịch |

### Flow Optimization Principles

| Nguyên tắc | Mô tả |
|------------|-------|
| **Min steps to value** | Điểm danh tự động save, không cần button |
| **Clear feedback** | Progress bar "8/10 đã điểm danh" |
| **Delight moments** | Toast "Hoàn thành!" khi done |
| **Error recovery** | Nhập lý do vắng khi chọn Absent |
| **Progressive disclosure** | Hiện detail khi click |

---

## Component Strategy

### Design System Components (from Tailwind CSS)

| Component | Trạng thái | Sử dụng |
|-----------|------------|---------|
| Button | ✅ Có | Primary, secondary, ghost buttons |
| Input | ✅ Có | Text input, textarea, search |
| Card | ✅ Có | StudentCard, ScheduleCard base |
| Table | ✅ Có | Danh sách học viên |
| Modal | ✅ Có | Confirm dialogs, detail views |
| Dropdown | ✅ Có | Select inputs, menus |
| Badge | ✅ Có | Status indicators |
| Avatar | ✅ Có | User avatars |
| Toast | ✅ Có | Notifications, success messages |

### Custom Components

#### AttendanceToggle

**Purpose:** Điểm danh nhanh trong 1 tap
**Usage:** Core experience - cho phép user toggle present/absent nhanh

**States:**
- Default: Xám nhạt, chưa chọn
- Present: Xanh (#8FA998) - có icon checkmark
- Absent: Đỏ (#EF4444) - có icon X
- Loading: Spinner khi đang save

**Interaction:**
- Tap để toggle giữa present/absent
- Mobile: Swipe right = present, swipe left = absent

#### StudentCard

**Purpose:** Hiển thị thông tin học viên trong danh sách
**Usage:** Danh sách học viên, tìm kiếm

**Anatomy:**
- Avatar (tròn, 40px)
- Tên học viên (bold)
- Nhóm học (badge)
- Trạng thái (đang học/tạm dừng)

**Interaction:**
- Click: Mở modal chi tiết

#### ScheduleCard

**Purpose:** Hiển thị thông tin lịch học/chăm sóc
**Usage:** Dashboard, danh sách lịch

**Anatomy:**
- Ngày/giờ (highlight)
- Chủ đề/chương trình
- Người chia sẻ/Kíp chăm sóc
- Nhóm học

**Actions:**
- Click: Xem chi tiết
- Button: Điểm danh (nếu là lịch hôm nay)

#### EvaluationForm

**Purpose:** Form đánh giá học viên
**Usage:** Sau buổi học/chăm sóc

**Anatomy:**
- Dropdown: Mức đánh giá (Nắm chắc, Theo kịp, Cần trợ thêm)
- Textarea: Nhận xét thêm

#### ProgressBar

**Purpose:** Hiển thị tiến trình điểm danh
**Usage:** Khi đang điểm danh

**Display:** "8/10 đã điểm danh" - fill theo tỷ lệ

#### FilterBar

**Purpose:** Tìm kiếm và lọc danh sách
**Usage:** Danh sách học viên, lịch

**Anatomy:**
- Search input
- Dropdown filters (nhóm học, trạng thái, ngày)

### Component Implementation Strategy

**Approach:**
- Build custom components using Tailwind CSS tokens
- Custom colors from Hoa Sen palette
- Consistent spacing với Tailwind utilities
- Reusable patterns for common use cases

### Implementation Roadmap

| Phase | Components | Ưu tiên | User Journey |
|-------|------------|---------|--------------|
| **Phase 1** | AttendanceToggle, StudentCard, ProgressBar | ⭐ Core | Điểm danh |
| **Phase 2** | ScheduleCard, FilterBar, EvaluationForm | ⭐ High | Quản lý |
| **Phase 3** | Reports, Export components | Medium | Báo cáo |

---

## UX Consistency Patterns

### Button Hierarchy

| Loại | Màu | Use case |
|------|-----|----------|
| **Primary** | #5B9BD5 (Xanh thiên thanh) | Submit, Save, Confirm |
| **Secondary** | #E8B4B8 (Sen hồng) | Cancel, Back |
| **Ghost** | Transparent | Delete, Edit |
| **Danger** | #EF4444 (Đỏ) | Xóa, Hủy (với confirmation) |

**Button States:**
- Default: Màu như trên
- Hover: 10% darker
- Active: 20% darker
- Disabled: 50% opacity, cursor not-allowed

### Feedback Patterns

| Loại | Icon | Màu | Toast duration |
|------|------|-----|----------------|
| **Success** | ✅ Check | #8FA998 | 3s |
| **Error** | ❌ X | #EF4444 | 5s |
| **Warning** | ⚠️ | #F59E0B | 5s |
| **Info** | ℹ️ | #5B9BD5 | 3s |

**Toast Position:** Top-right (desktop), Top-center (mobile)
**Behavior:** Auto-dismiss, có nút close

### Form Patterns

| Pattern | Mô tả |
|---------|-------|
| **Inline validation** | Validate khi user nhập, không đợi submit |
| **Error messages** | Hiện dưới input, màu đỏ |
| **Required fields** | Dấu * đỏ, label bold |
| **Auto-save** | Lưu tự động khi blur khỏi field |

**Input States:**
- Default: Border xám #D1D5DB
- Focus: Border primary #5B9BD5 + shadow
- Error: Border đỏ #EF4444 + message
- Disabled: Background #F3F4F6, opacity 50%

### Navigation Patterns

| Pattern | Mô tả |
|---------|-------|
| **Top nav** | Logo + 5 items (Dashboard, Học viên, Lịch, Báo cáo, Cài đặt) |
| **Breadcrumb** | Cho nested pages |
| **Back button** | Mobile: floating back, Desktop: top left |
| **Active state** | Underline màu primary |

**Mobile Navigation:**
- Hamburger menu cho tablet
- Bottom nav cho mobile (4 items chính)

### Empty States & Loading

| Khi nào | Hiển thị |
|---------|----------|
| Không có dữ liệu | Icon + "Chưa có dữ liệu" + CTA button |
| Tìm không thấy | "Không tìm thấy kết quả" + gợi ý lọc |
| Lỗi load | "Không thể tải dữ liệu" + Retry button |
| Loading | Skeleton screens thay vì spinner |

---

## Responsive Design & Accessibility

### Responsive Strategy

| Device | Width | Layout | Navigation |
|--------|-------|--------|------------|
| **Mobile** | < 768px | Single column | Bottom nav (4 items) |
| **Tablet** | 768-1024px | 2 columns | Hamburger menu |
| **Desktop** | > 1024px | Multi-column | Top nav (5 items) |

**Approach:** Mobile-first - thiết kế mobile trước, scale up lên desktop

### Breakpoint Strategy

| Breakpoint | Width | Layout change |
|------------|-------|---------------|
| sm | < 640px | Mobile layout |
| md | 640-1024px | Tablet layout |
| lg | > 1024px | Desktop layout |

**Tailwind breakpoints:** Sử dụng Tailwind's default breakpoints

### Accessibility Strategy (WCAG 2.1 AA)

| Yêu cầu | Tiêu chuẩn | Implementation |
|---------|------------|-----------------|
| **Contrast** | ≥ 4.5:1 cho text | Hoa Sen palette đảm bảo contrast |
| **Touch targets** | ≥ 44x44px | Buttons, inputs đủ lớn |
| **Keyboard** | Tab navigation | Focus visible, logical order |
| **Screen reader** | ARIA labels | Semantic HTML, labels |
| **Focus** | Visible indicators | Outline khi focus |

### Testing Strategy

| Loại | Công cụ/Phương pháp |
|------|---------------------|
| Responsive | Chrome DevTools, real devices |
| Accessibility | Lighthouse, axe extension |
| Screen reader | VoiceOver (Mac), NVDA (Windows) |
| Keyboard | Manual tab-through testing |

### Implementation Guidelines

**Responsive Development:**
- Sử dụng Tailwind's responsive classes
- Mobile-first: `md:`, `lg:` prefixes
- Relative units: rem, %, vw/vh

**Accessibility Development:**
- Semantic HTML: `<button>`, `<input>`, `<label>`
- ARIA: `aria-label`, `aria-describedby`
- Focus management: `tabIndex`, focus visible

---

## ✅ UX Design Specification Complete

**Tổng kết:**

- ✅ 13 steps đã hoàn thành
- ✅ Color palette: Phong cách Hoa Sen (thanh tịnh, văn minh, bình an)
- ✅ Design System: Tailwind CSS
- ✅ Design Direction: Minimalist Lotus
- ✅ Core Experience: Điểm danh 1 tap
- ✅ Components: Custom components đã định nghĩa
- ✅ UX Patterns: Consistency patterns đã thiết lập
- ✅ Responsive & A11y: WCAG 2.1 AA

**File output:** `_bmad-output/planning_artifacts/ux-design-specification.md`

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->