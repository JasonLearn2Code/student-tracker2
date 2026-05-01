---
stepsCompleted:
  - step-01-validate-prerequisites
  - step-02-design-epics
  - step-03-create-stories
inputDocuments:
  - prd.md
  - architecture.md
  - ux-design-specification.md
workflowType: epics-and-stories
project_name: student-tracker
user_name: JASON
date: 2026-04-30
status: complete
---

# student-tracker - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for student-tracker, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements (FR1-FR69)

**1. Quản lý tài khoản & Xác thực (Journey 1-5)**

FR1: Admin có thể tạo tài khoản người dùng với các vai trò (Gia đình chia sẻ, Người chia sẻ, Kíp chăm sóc)
FR2: Admin có thể initial setup (tạo admin account đầu tiên)
FR3: Admin có thể gán nhiều vai trò cho 1 tài khoản người dùng
FR4: Admin có thể xem tất cả tài khoản người dùng và thống kê sử dụng
FR5: Người dùng có thể đăng nhập bằng username/password
FR6: Password policy (min 8 ký tự)
FR7: Người dùng có thể xem vai trò được gán của mình
FR8: Người dùng có thể đăng xuất
FR9: Người dùng có thể đổi mật khẩu
FR10: Người dùng có thể reset mật khẩu khi quên
FR11: Người dùng phải đổi password lần đầu đăng nhập

**2. Quản lý Gia đình chia sẻ**

FR12: Admin có thể tạo/sửa/xóa bản ghi Gia đình chia sẻ
FR13: Gia đình chia sẻ có thể xem học viên trong gia đình mình
FR14: Gia đình chia sẻ có thể quản lý chương trình cho gia đình mình
FR15: Gia đình chia sẻ có thể quản lý học viên cho gia đình mình
FR16: Gia đình chia sẻ có thể quản lý lịch cho gia đình mình

**3. Quản lý Chương trình học (Journey 6)**

FR17: Gia đình chia sẻ có thể tạo/sửa/xóa chương trình học
FR18: Gia đình chia sẻ có thể tạo/sửa/xóa chủ đề/buổi học trong chương trình
FR19: Gia đình chia sẻ có thể tạo/sửa/xóa nhóm học
FR20: Gia đình chia sẻ có thể gán học viên vào nhóm học cũng như đổi gán học viên sang nhóm học khác
FR21: Gia đình chia sẻ có thể bulk assign students to groups (gán học viên vào nhiều nhóm cùng lúc)

**4. Quản lý học viên (Journey 7-12)**

FR22: Gia đình chia sẻ có thể tạo/sửa/xóa bản ghi học viên
FR23: Gia đình chia sẻ có thể gán học viên vào nhóm học
FR24: Gia đình chia sẻ có thể gán Kíp chăm sóc cá nhân và Kíp giải quyết vấn đề cho học viên
FR25: Gia đình chia sẻ có thể xem hồ sơ học viên bao gồm tất cả đánh giá
FR26: Gia đình chia sẻ có thể tìm kiếm và lọc học viên
FR27: Admin có thể import dữ liệu học viên từ file Excel
FR28: System có thể map cột Excel vào các trường học viên
FR29: System có thể validate dữ liệu khi import (trùng lặp, format sai)
FR30: Gia đình chia sẻ có thể xem hồ sơ học viên chi tiết
FR31: Gia đình chia sẻ có thể xem danh sách nhóm học và học viên trong nhóm
FR32: Gia đình chia sẻ có thể xem và quản lý hệ thống tâm đạo

**5. Quản lý Lịch học (Journey 13-14)**

FR33: Gia đình chia sẻ có thể tạo lịch học cho nhóm học
FR34: Admin/Gia đình chia sẻ có thể sửa lịch học đã tạo
FR35: Admin/Gia đình chia sẻ có thể hủy lịch học đã tạo
FR36: Gia đình chia sẻ có thể gán Người chia sẻ vào lịch học (buổi học)
FR37: System có thể gửi thông báo cho Người chia sẻ khi được gán vào lịch học (buổi học)
FR38: Admin, Gia đình chia sẻ, Người chia sẻ có thể xem lịch học

**6. Quản lý Lịch chăm sóc (Journey 15-16)**

FR39: Kíp chăm sóc có thể tạo lịch chăm sóc cho danh sách học viên được chọn
FR40: Kíp chăm sóc có thể xem các buổi chăm sóc tiếp theo
FR41: Kíp chăm sóc có thể xem danh sách học viên tham gia buổi chăm sóc tiếp theo
FR42: Kíp chăm sóc có thể sửa lịch chăm sóc đã tạo
FR43: Kíp chăm sóc có thể hủy lịch chăm sóc đã tạo

**7. Chuẩn bị trước buổi học/chăm sóc (Journey 17-18)**

FR44: Người chia sẻ có thể xem các buổi học tiếp theo của nhóm mình
FR45: Người chia sẻ có thể xem danh sách học viên tham gia buổi học tiếp theo
FR46: Người chia sẻ có thể bấm vào thẻ tên học viên để xem tất cả đánh giá từ trước tới giờ của học viên trước khi vào lịch học (buổi học)
FR47: Kíp chăm sóc có thể xem các buổi chăm sóc tiếp theo
FR48: Kíp chăm sóc có thể xem danh sách học viên tham gia buổi chăm sóc tiếp theo
FR49: Kíp chăm sóc có thể bấm vào thẻ tên học viên để xem tất cả đánh giá từ trước tới giờ của học viên trước khi vào buổi chăm sóc

**8. Điểm danh & Đánh giá sau buổi học (Journey 19-21)**

FR50: Gia đình chia sẻ có thể cập nhật trạng thái điểm danh (tham gia/vắng) sau buổi học
FR51: Gia đình chia sẻ có thể nhập lý do vắng
FR52: Người chia sẻ có thể đánh giá học viên sau buổi học
FR53: Người chia sẻ có thể sửa đánh giá đã tạo
FR54: Người chia sẻ có thể xóa đánh giá đã tạo
FR55: Admin có thể xem tất cả bản ghi điểm danh
FR56: Gia đình chia sẻ có thể xem bản ghi điểm danh của gia đình mình
FR57: Người chia sẻ có thể xem bản ghi điểm danh của buổi mình phụ trách

**9. Điểm danh & Đánh giá sau buổi chăm sóc (Journey 22-23)**

FR58: Kíp chăm sóc có thể cập nhật điểm danh và đánh giá sau buổi chăm sóc
FR59: Kíp chăm sóc có thể sửa đánh giá đã tạo
FR60: Kíp chăm sóc có thể xóa đánh giá đã tạo

**10. Báo cáo & Phân tích (Journey 24-26)**

FR61: Gia đình chia sẻ có thể xem báo cáo học viên vắng
FR62: Gia đình chia sẻ có thể tạo lịch bù cho học viên vắng
FR63: Gia đình chia sẻ có thể xem báo cáo hệ thống tâm đạo (>=3 người, trực tiếp/gián tiếp/tổng)
FR64: Gia đình chia sẻ có thể export báo cáo ra Excel
FR65: Gia đình chia sẻ có thể xem báo cáo học viên đã học đủ các buổi học cụ thể
FR66: Gia đình chia sẻ có thể tạo nhóm mới từ học viên đủ điều kiện

**11. Audit Trail**

FR67: Admin có thể xem lịch sử hoạt động (ai làm gì, khi nào)
FR68: System hiển thị confirmation trước khi xóa
FR69: Soft delete thay vì hard delete

---

### Non-Functional Requirements (NFRs)

**Performance**

- Page tải trong 2 giây (4G mobile)
- Real-time sync trong vòng 5 giây
- Hỗ trợ 100 người dùng đồng thời với response time < 2s

**Security**

- Mật khẩu mã hóa bcrypt với ít nhất 12 vòng lặp
- Session timeout sau 30 phút không hoạt động
- Row-level permission (RLS) đảm bảo data isolation

**Scalability**

- Hỗ trợ 500 học viên và 100 người dùng đồng thời (ban đầu)
- Có khả năng scale lên 5000 học viên và 500 người dùng đồng thời
- Kiến trúc cho phép scale up 10x không cần tái cấu trúc lớn

**Accessibility**

- Responsive trên thiết bị di động từ 375px trở lên
- Tỷ lệ tương phản màu sắc tuân thủ WCAG 2.1 AA

**Integration**

- Import/Export Excel (.xlsx) với thời gian xử lý < 5 giây cho 1000 dòng

---

### Additional Requirements (from Architecture)

**Tech Stack:**

- Next.js 14 (App Router) + Tailwind CSS + TypeScript
- Supabase (PostgreSQL, Auth, Realtime) - KHÔNG dùng Prisma
- Supabase Client Direct với TypeScript types viết tay

**Infrastructure:**

- Supabase Free Tier: 500MB PostgreSQL, 1GB storage
- Deployment: Supabase hosting

**Security Implementation:**

- 4 Roles RBAC: Admin, Gia đình chia sẻ, Người chia sẻ, Kíp chăm sóc
- Supabase RLS policies cho tất cả tables
- RLS Matrix đã defined trong architecture.md

**Project Structure:**

- src/app/ cho Next.js App Router
- src/components/ (ui, features, forms, layout)
- src/context/, src/hooks/, src/lib/, src/services/, src/validations/, src/actions/, src/types/
- supabase/migrations/ cho SQL migrations
- middleware.ts cho auth protection

---

### UX Design Requirements (from UX Spec)

**Design System:**

- Color palette: Hoa Sen (đã defined trong UX spec)
- Typography, spacing, border-radius tokens
- Responsive breakpoints

**Core Components:**

- ConfirmActions component
- StatusMessage component
- EmptyState component
- FocusIndicator component

**User Experience:**

- Mobile-first: 375px+ breakpoints
- Quick actions cho điểm danh và đánh giá
- Dashboard hiển thị thông tin quan trọng ngay khi login
- Pop-up hoặc slide panel cho xem đánh giá học viên
- Visual hierarchy rõ ràng

**Accessibility:**

- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support

**Evaluation Form UI:**

- Scale 1-3 dropdown: "Cần trợ thêm", "Theo kịp bài", "Nhận được tốt"
- Comments text input

**Attendance Form UI:**

- Present/Absent dropdown
- Lý do vắng text input (hiện khi chọn Absent)

**Export Excel UX:**

- Preview trước khi download
- Click export → Download file

---

### FR Coverage Map

*(To be completed in Step 2 - Design Epics)*

---

## Epic List

| Epic # | Title | User Value | Key FRs | Dependencies |
|--------|-------|------------|---------|--------------|
| **Epic 1** | Authentication & User Management | Users can register, login, manage profiles, password | FR1-11 | None (Foundation) |
| **Epic 2** | Family & Student Management | Families can manage their students and profile data | FR12-16, FR22-32 | Epic 1 |
| **Epic 3** | Program & Group Management | Families can create programs, topics, and student groups | FR17-21 | Epic 1, Epic 2 |
| **Epic 4** | Session Scheduling | Families can create/manage learning sessions, sharers can view | FR33-38 | Epic 1, Epic 2, Epic 3 |
| **Epic 5** | Care Team Scheduling | Care team can create/manage care schedules | FR39-43 | Epic 1, Epic 2 |
| **Epic 6** | Session Preparation | Sharers and care team can prepare for upcoming sessions | FR44-49 | Epic 4, Epic 5 |
| **Epic 7** | Attendance & Assessment | Users can take attendance and evaluate students | FR50-60 | Epic 4, Epic 5, Epic 6 |
| **Epic 8** | Reports & Analytics | Families can view reports and export data | FR61-66 | Epic 2, Epic 7 |
| **Epic 9** | Admin & Security | Admins can manage system, view audit trail | FR67-69 | All previous |
| **Epic 10** | UX & Design System | Implement design tokens, components, responsive UI | UX Requirements | Parallel (all) |

---

### Epic Dependency Flow

```
Epic 1 (Auth)
    ↓
Epic 2 (Family/Students) → Epic 3 (Programs/Groups)
    ↓                           ↓
Epic 4 (Sessions) ←───────── Epic 5 (Care Schedules)
    ↓                           ↓
Epic 6 (Preparation) → Epic 7 (Attendance/Assessment)
    ↓                           ↓
                 Epic 8 (Reports)
                      ↓
                 Epic 9 (Admin/Security)

Epic 10 (UX) runs in parallel with all epics
```

---

### Epic Summary

| Epic | Stories Estimate | Priority |
|------|------------------|----------|
| Epic 1: Auth & User Management | ~5 stories | P0 - Foundation |
| Epic 2: Family & Student Management | ~8 stories | P0 - Core |
| Epic 3: Program & Group Management | ~5 stories | P0 - Core |
| Epic 4: Session Scheduling | ~4 stories | P1 |
| Epic 5: Care Team Scheduling | ~3 stories | P1 |
| Epic 6: Session Preparation | ~2 stories | P1 |
| Epic 7: Attendance & Assessment | ~6 stories | P1 |
| Epic 8: Reports & Analytics | ~4 stories | P2 |
| Epic 9: Admin & Security | ~3 stories | P2 |
| Epic 10: UX & Design System | ~6 stories | P0 (Parallel) |

**Total: ~46 stories across 10 epics**

---

## Epic 1: Authentication & User Management

**Epic Goal:** Người dùng có thể đăng ký, đăng nhập, quản lý profile và reset password một cách an toàn.

### Story 1.1: Admin tạo người dùng với vai trò

Là một Admin,
Tôi muốn tạo tài khoản người dùng với vai trò cụ thể,
Để tôi có thể thiết lập hệ thống cho các loại người dùng khác nhau.

**Acceptance Criteria:**

- **Given** Admin đã đăng nhập
- **When** Admin tạo người dùng mới với chọn vai trò (Gia đình chia sẻ, Người chia sẻ, hoặc Kíp chăm sóc)
- **Then** Tài khoản người dùng được tạo với vai trò đã chọn
- **And** Người dùng có thể đăng nhập với mật khẩu mặc định

### Story 1.2: Người dùng đăng nhập

Là một Người dùng,
Tôi muốn đăng nhập bằng username và password,
Để tôi có thể truy cập hệ thống.

**Acceptance Criteria:**

- **Given** Người dùng có thông tin đăng nhập hợp lệ
- **When** Người dùng nhập username và password
- **Then** Người dùng được chuyển đến dashboard
- **And** Phiên làm việc được tạo

### Story 1.3: Người dùng đăng xuất

Là một Người dùng,
Tôi muốn đăng xuất,
Để tôi có thể kết thúc phiên làm việc một cách an toàn.

**Acceptance Criteria:**

- **Given** Người dùng đã đăng nhập
- **When** Người dùng bấm nút đăng xuất
- **Then** Phiên làm việc được kết thúc
- **And** Người dùng được chuyển đến trang đăng nhập

### Story 1.4: Người dùng xem profile

Là một Người dùng,
Tôi muốn xem thông tin profile của mình,
Để tôi có thể xem chi tiết và vai trò được gán.

**Acceptance Criteria:**

- **Given** Người dùng đã đăng nhập
- **When** Người dùng truy cập trang profile
- **Then** Tên, email và vai trò của người dùng được hiển thị

### Story 1.5: Người dùng đổi mật khẩu

Là một Người dùng,
Tôi muốn đổi mật khẩu của mình,
Để tôi có thể duy trì bảo mật tài khoản.

**Acceptance Criteria:**

- **Given** Người dùng đã đăng nhập
- **When** Người dùng nhập mật khẩu hiện tại và mật khẩu mới (tối thiểu 8 ký tự)
- **Then** Mật khẩu được cập nhật
- **And** Người dùng có thể đăng nhập với mật khẩu mới

### Story 1.6: Người dùng reset mật khẩu khi quên

Là một Người dùng,
Tôi muốn reset mật khẩu khi quên,
Để tôi có thể lấy lại quyền truy cập tài khoản.

**Acceptance Criteria:**

- **Given** Người dùng đang ở trang đăng nhập
- **When** Người dùng bấm "Quên mật khẩu", nhập email, nhận link reset
- **Then** Người dùng có thể đặt mật khẩu mới
- **And** Người dùng có thể đăng nhập với mật khẩu mới

---

## Epic 2: Family & Student Management

**Epic Goal:** Gia đình có thể quản lý học viên và dữ liệu profile của họ.

### Story 2.1: Admin tạo bản ghi Gia đình

Là một Admin,
Tôi muốn tạo bản ghi Gia đình,
Để tôi có thể tổ chức người dùng thành các đơn vị gia đình.

**Acceptance Criteria:**

- **Given** Admin đã đăng nhập
- **When** Admin tạo Gia đình mới với tên và chi tiết
- **Then** Bản ghi Gia đình được tạo
- **And** Admin có thể gán người dùng vào Gia đình này

### Story 2.2: Gia đình xem học viên của mình

Là một Gia đình chia sẻ,
Tôi muốn xem tất cả học viên trong gia đình mình,
Để tôi có thể quản lý họ hiệu quả.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình xem danh sách học viên
- **Then** Chỉ học viên thuộc gia đình họ được hiển thị

### Story 2.3: Gia đình thêm học viên mới

Là một Gia đình chia sẻ,
Tôi muốn thêm học viên mới với thông tin của họ,
Để tôi có thể mở rộng danh sách học viên.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình nhập chi tiết học viên (tên, năm sinh, SĐT, thông tin người giúp)
- **Then** Bản ghi học viên được tạo
- **And** Học viên xuất hiện trong danh sách học viên của gia đình

### Story 2.4: Gia đình sửa thông tin học viên

Là một Gia đình chia sẻ,
Tôi muốn sửa thông tin học viên,
Để tôi có thể cập nhật dữ liệu học viên.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình sửa các trường thông tin học viên và lưu
- **Then** Thông tin học viên được cập nhật

### Story 2.5: Gia đình xóa học viên

Là một Gia đình chia sẻ,
Tôi muốn xóa bản ghi học viên,
Để tôi có thể loại bỏ học viên không còn hoạt động.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình bấm xóa và xác nhận
- **Then** Học viên được soft-delete (FR69)
- **And** Hộp thoại xác nhận xuất hiện trước khi xóa (FR68)

### Story 2.6: Gia đình gán kíp chăm sóc cho học viên

Là một Gia đình chia sẻ,
Tôi muốn gán thành viên kíp chăm sóc cho học viên,
Để mỗi học viên có hỗ trợ chăm sóc riêng.

**Acceptance Criteria:**

- **Given** Gia đình đang xem chi tiết học viên
- **When** Gia đình chọn Kíp chăm sóc cá nhân và Kíp giải quyết vấn đề
- **Then** Phân công kíp chăm sóc được lưu
- **And** Thành viên kíp chăm sóc có thể xem học viên được gán

### Story 2.7: Gia đình tìm kiếm và lọc học viên

Là một Gia đình chia sẻ,
Tôi muốn tìm kiếm và lọc học viên,
Để tôi có thể tìm học viên cụ thể nhanh chóng.

**Acceptance Criteria:**

- **Given** Gia đình đang ở trang danh sách học viên
- **When** Gia đình nhập từ khóa tìm kiếm hoặc áp dụng bộ lọc
- **Then** Học viên phù hợp được hiển thị

### Story 2.8: Admin import học viên từ Excel

Là một Admin,
Tôi muốn import dữ liệu học viên từ Excel,
Để tôi có thể nhanh chóng thêm nhiều học viên.

**Acceptance Criteria:**

- **Given** Admin có file Excel chứa dữ liệu học viên
- **When** Admin upload file Excel, map columns, validate dữ liệu
- **Then** Học viên được import với phản hồi validation
- **And** Các dòng không hợp lệ được đánh dấu với thông báo lỗi (FR29)

---

## Epic 3: Program & Group Management

**Epic Goal:** Gia đình có thể tạo chương trình học, chủ đề và quản lý nhóm học viên.

### Story 3.1: Gia đình tạo chương trình học

Là một Gia đình chia sẻ,
Tôi muốn tạo chương trình học mới,
Để tôi có thể tổ chức nội dung giảng dạy.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình tạo chương trình học với tên và mô tả
- **Then** Chương trình học được tạo
- **And** Gia đình có thể thêm chủ đề vào chương trình

### Story 3.2: Gia đình tạo/sửa/xóa chủ đề trong chương trình

Là một Gia đình chia sẻ,
Tôi muốn quản lý các chủ đề trong chương trình,
Để tôi có thể tổ chức nội dung bài học.

**Acceptance Criteria:**

- **Given** Gia đình đã tạo chương trình học
- **When** Gia đình thêm/sửa/xóa chủ đề (buổi học)
- **Then** Chủ đề được cập nhật
- **And** Thứ tự chủ đề có thể sắp xếp (drag drop hoặc arrow up/down)

### Story 3.3: Gia đình tạo nhóm học

Là một Gia đình chia sẻ,
Tôi muốn tạo nhóm học viên,
Để tôi có thể tổ chức học viên theo nhóm.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình tạo nhóm học với tên
- **Then** Nhóm học được tạo
- **And** Gia đình có thể gán học viên vào nhóm

### Story 3.4: Gia đình gán học viên vào nhóm

Là một Gia đình chia sẻ,
Tôi muốn gán học viên vào nhóm học,
Để tôi có thể tổ chức học viên theo nhóm cụ thể.

**Acceptance Criteria:**

- **Given** Gia đình đã tạo nhóm học và có học viên
- **When** Gia đình chọn học viên và gán vào nhóm
- **Then** Học viên được gán vào nhóm
- **And** Có thể gán học viên vào nhiều nhóm cùng lúc (bulk assign - FR21)

### Story 3.5: Gia đình chuyển học viên sang nhóm khác

Là một Gia đình chia sẻ,
Tôi muốn chuyển học viên sang nhóm khác,
Để tôi có thể điều chỉnh tổ chức học viên.

**Acceptance Criteria:**

- **Given** Học viên đang ở một nhóm
- **When** Gia đình chuyển học viên sang nhóm mới
- **Then** Học viên được cập nhật sang nhóm mới

---

## Epic 4: Session Scheduling

**Epic Goal:** Gia đình có thể tạo và quản lý lịch học, Người chia sẻ có thể xem lịch.

### Story 4.1: Gia đình tạo lịch học

Là một Gia đình chia sẻ,
Tôi muốn tạo lịch học cho nhóm,
Để tôi có thể lên lịch các buổi học.

**Acceptance Criteria:**

- **Given** Gia đình đã tạo chương trình và nhóm học
- **When** Gia đình tạo lịch học với ngày, giờ, chương trình, chủ đề
- **Then** Lịch học được tạo
- **And** Gia đình có thể gán Người chia sẻ vào lịch

### Story 4.2: Gia đình gán Người chia sẻ vào lịch học

Là một Gia đình chia sẻ,
Tôi muốn gán Người chia sẻ vào lịch học,
Để người đó biết mình phụ trách buổi học nào.

**Acceptance Criteria:**

- **Given** Lịch học đã được tạo
- **When** Gia đình chọn Người chia sẻ để gán vào lịch học
- **Then** Người chia sẻ được gán vào buổi học
- **And** Người chia sẻ nhận được thông báo (FR37)

### Story 4.3: Người dùng xem lịch học

Là một Người dùng (Admin/Gia đình/Người chia sẻ),
Tôi muốn xem lịch học,
Để tôi biết các buổi học sắp tới.

**Acceptance Criteria:**

- **Given** Người dùng đã đăng nhập
- **When** Người dùng truy cập trang lịch học
- **Then** Lịch học được hiển thị theo ngày/tháng

### Story 4.4: Gia đình sửa/xóa lịch học

Là một Gia đình chia sẻ,
Tôi muốn sửa hoặc hủy lịch học đã tạo,
Để tôi có thể điều chỉnh khi cần.

**Acceptance Criteria:**

- **Given** Lịch học đã tồn tại
- **When** Gia đình sửa thông tin lịch và lưu HOẶC hủy lịch
- **Then** Lịch học được cập nhật hoặc bị hủy
- **And** Xác nhận trước khi hủy (FR68)

---

## Epic 5: Care Team Scheduling

**Epic Goal:** Kíp chăm sóc có thể tạo và quản lý lịch chăm sóc.

### Story 5.1: Kíp chăm sóc tạo lịch chăm sóc

Là một Kíp chăm sóc,
Tôi muốn tạo lịch chăm sóc cho học viên,
Để tôi có thể lên lịch các buổi chăm sóc.

**Acceptance Criteria:**

- **Given** Kíp chăm sóc đã đăng nhập
- **When** Kíp chăm sóc chọn loại (chăm sóc cá nhân / giải quyết vấn đề), ngày giờ, danh sách học viên (5-7 người)
- **Then** Lịch chăm sóc được tạo
- **And** Gia đình và Kíp chăm sóc đó thấy được lịch

### Story 5.2: Kíp chăm sóc xem lịch chăm sóc tiếp theo

Là một Kíp chăm sóc,
Tôi muốn xem các buổi chăm sóc tiếp theo,
Để tôi biết mình cần chuẩn bị những gì.

**Acceptance Criteria:**

- **Given** Kíp chăm sóc đã đăng nhập
- **When** Kíp chăm sóc xem lịch chăm sóc sắp tới
- **Then** Danh sách buổi chăm sóc tiếp theo được hiển thị
- **And** Bao gồm danh sách học viên tham gia (FR41, FR48)

### Story 5.3: Kíp chăm sóc sửa/xóa lịch chăm sóc

Là một Kíp chăm sóc,
Tôi muốn sửa hoặc hủy lịch chăm sóc đã tạo,
Để tôi có thể điều chỉnh khi cần.

**Acceptance Criteria:**

- **Given** Lịch chăm sóc đã tồn tại
- **When** Kíp chăm sóc sửa thông tin và lưu HOẶC hủy lịch
- **Then** Lịch chăm sóc được cập nhật hoặc bị hủy

---

## Epic 6: Session Preparation

**Epic Goal:** Người chia sẻ và Kíp chăm sóc có thể chuẩn bị trước buổi học/chăm sóc.

### Story 6.1: Người chia sẻ xem buổi học tiếp theo và chuẩn bị

Là một Người chia sẻ,
Tôi muốn xem buổi học tiếp theo và chuẩn bị,
Để tôi có thể chuẩn bị bài giảng hiệu quả.

**Acceptance Criteria:**

- **Given** Người chia sẻ đã đăng nhập
- **When** Người chia sẻ xem lịch học tiếp theo, xem nhóm mình phụ trách
- **Then** Buổi học tiếp theo được hiển thị
- **And** Người chia sẻ có thể xem danh sách học viên tham gia (FR44, FR45)

### Story 6.2: Người chia sẻ xem lịch sử đánh giá học viên

Là một Người chia sẻ,
Tôi muốn xem tất cả đánh giá của học viên từ trước tới giờ,
Để tôi biết tình trạng học viên trước khi dạy.

**Acceptance Criteria:**

- **Given** Người chia sẻ đang xem buổi học tiếp theo
- **When** Người chia sẻ bấm vào thẻ học viên
- **Then** Toàn bộ đánh giá của Người chia sẻ và Kíp chăm sóc từ trước tới giờ được hiển thị (FR46)

### Story 6.3: Kíp chăm sóc xem buổi chăm sóc tiếp theo và chuẩn bị

Là một Kíp chăm sóc,
Tôi muốn xem buổi chăm sóc tiếp theo và chuẩn bị,
Để tôi có thể chuẩn bị hiệu quả.

**Acceptance Criteria:**

- **Given** Kíp chăm sóc đã đăng nhập
- **When** Kíp chăm sóc xem lịch chăm sóc tiếp theo, xem danh sách học viên mình phụ trách
- **Then** Buổi chăm sóc tiếp theo được hiển thị (FR47, FR48)

### Story 6.4: Kíp chăm sóc xem lịch sử đánh giá học viên

Là một Kíp chăm sóc,
Tôi muốn xem tất cả đánh giá của học viên từ trước tới giờ,
Để tôi biết tình trạng học viên trước khi chăm sóc.

**Acceptance Criteria:**

- **Given** Kíp chăm sóc đang xem buổi chăm sóc tiếp theo
- **When** Kíp chăm sóc bấm vào thẻ học viên
- **Then** Toàn bộ đánh giá của Người chia sẻ và Kíp chăm sóc từ trước tới giờ được hiển thị (FR49)

---

## Epic 7: Attendance & Assessment

**Epic Goal:** Người dùng có thể điểm danh và đánh giá học viên sau buổi học/chăm sóc.

### Story 7.1: Gia đình điểm danh sau buổi học

Là một Gia đình chia sẻ,
Tôi muốn cập nhật trạng thái điểm danh sau buổi học,
Để tôi có thể theo dõi việc tham gia của học viên.

**Acceptance Criteria:**

- **Given** Buổi học đã kết thúc
- **When** Gia đình cập nhật trạng thái (tham gia/vắng) cho từng học viên
- **Then** Điểm danh được lưu
- **And** Gia đình có thể nhập lý do vắng (FR51)

### Story 7.2: Người chia sẻ đánh giá học viên sau buổi học

Là một Người chia sẻ,
Tôi muốn đánh giá học viên sau buổi học,
Để tôi có thể ghi nhận tiến độ học tập.

**Acceptance Criteria:**

- **Given** Buổi học đã kết thúc
- **When** Người chia sẻ đánh giá từng học viên (nắm chắc, ứng dụng, giải quyết vấn đề)
- **Then** Đánh giá được lưu
- **And** Gia đình và Kíp chăm sóc có thể xem đánh giá

### Story 7.3: Người chia sẻ sửa/xóa đánh giá

Là một Người chia sẻ,
Tôi muốn sửa hoặc xóa đánh giá đã tạo,
Để tôi có thể điều chỉnh khi cần.

**Acceptance Criteria:**

- **Given** Đánh giá đã tồn tại
- **When** Người chia sẻ sửa đánh giá và lưu HOẶC xóa đánh giá
- **Then** Đánh giá được cập nhật hoặc bị xóa
- **And** Xác nhận trước khi xóa (FR68)

### Story 7.4: Admin/Gia đình/Người chia sẻ xem điểm danh

Là một Người dùng (Admin/Gia đình/Người chia sẻ),
Tôi muốn xem bản ghi điểm danh,
Để tôi có thể theo dõi việc tham gia của học viên.

**Acceptance Criteria:**

- **Given** Người dùng đã đăng nhập
- **When** Người dùng truy cập xem điểm danh
- **Then** Bản ghi điểm danh được hiển thị (FR55, FR56, FR57)

### Story 7.5: Kíp chăm sóc điểm danh và đánh giá sau buổi chăm sóc

Là một Kíp chăm sóc,
Tôi muốn cập nhật điểm danh và đánh giá sau buổi chăm sóc,
Để tôi có thể ghi nhận kết quả chăm sóc.

**Acceptance Criteria:**

- **Given** Buổi chăm sóc đã kết thúc
- **When** Kíp chăm sóc cập nhật điểm danh (tham gia/vắng + lý do) và đánh giá từng học viên
- **Then** Điểm danh và đánh giá được lưu
- **And** Gia đình có thể xem

### Story 7.6: Kíp chăm sóc sửa/xóa đánh giá

Là một Kíp chăm sóc,
Tôi muốn sửa hoặc xóa đánh giá đã tạo,
Để tôi có thể điều chỉnh khi cần.

**Acceptance Criteria:**

- **Given** Đánh giá đã tồn tại
- **When** Kíp chăm sóc sửa đánh giá và lưu HOẶC xóa đánh giá
- **Then** Đánh giá được cập nhật hoặc bị xóa

---

## Epic 8: Reports & Analytics

**Epic Goal:** Gia đình có thể xem báo cáo và export dữ liệu.

### Story 8.1: Gia đình xem báo cáo học viên vắng

Là một Gia đình chia sẻ,
Tôi muốn xem báo cáo học viên vắng,
Để tôi có thể sắp xếp lịch bù.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình truy cập báo cáo học viên vắng
- **Then** Danh sách học viên vắng được hiển thị, gom nhóm theo chủ đề/buổi học (FR61)

### Story 8.2: Gia đình tạo lịch bù cho học viên vắng

Là một Gia đình chia sẻ,
Tôi muốn tạo lịch bù cho học viên vắng,
Để học viên có thể bù buổi học đã miss.

**Acceptance Criteria:**

- **Given** Gia đình đang xem báo cáo học viên vắng
- **When** Gia đình tạo lịch bù cho học viên vắng
- **Then** Lịch bù được tạo (FR62)

### Story 8.3: Gia đình xem báo cáo hệ thống tâm đạo

Là một Gia đình chia sẻ,
Tôi muốn xem báo cáo hệ thống tâm đạo (>=3 người),
Để tôi có thể theo dõi mạng lưới hỗ trợ học viên.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình xem báo cáo hệ thống tâm đạo với bộ lọc (trực tiếp/gián tiếp/tất cả)
- **Then** Danh sách học viên có >= 3 người trong hệ thống tâm đạo được hiển thị (FR63)

### Story 8.4: Gia đình export báo cáo ra Excel

Là một Gia đình chia sẻ,
Tôi muốn export báo cáo ra Excel,
Để tôi có thể lưu trữ hoặc chia sẻ với người khác.

**Acceptance Criteria:**

- **Given** Gia đình đang xem báo cáo
- **When** Gia đình bấm export và xem preview
- **Then** File Excel được tải xuống (FR64)

### Story 8.5: Gia đình xem báo cáo học viên đủ buổi

Là một Gia đình chia sẻ,
Tôi muốn xem báo cáo học viên đã học đủ các buổi học cụ thể,
Để tôi có thể ghép nhóm mới.

**Acceptance Criteria:**

- **Given** Gia đình đã đăng nhập
- **When** Gia đình chọn các chủ đề/buổi học, lọc học viên đủ buổi + trạng thái "Còn theo học"
- **Then** Danh sách học viên đủ điều kiện được hiển thị (FR65)

### Story 8.6: Gia đình tạo nhóm mới từ học viên đủ điều kiện

Là một Gia đình chia sẻ,
Tôi muốn tạo nhóm mới từ học viên đủ điều kiện,
Để tôi có thể tổ chức nhóm học viên mới.

**Acceptance Criteria:**

- **Given** Gia đình đang xem báo cáo học viên đủ buổi
- **When** Gia đình chọn học viên và tạo nhóm mới
- **Then** Nhóm mới được tạo với các học viên đã chọn (FR66)

---

## Epic 9: Admin & Security

**Epic Goal:** Admin có thể quản lý hệ thống, xem audit trail và đảm bảo bảo mật.

### Story 9.1: Admin xem lịch sử hoạt động (audit trail)

Là một Admin,
Tôi muốn xem lịch sử hoạt động của người dùng,
Để tôi có thể theo dõi ai đã làm gì trong hệ thống.

**Acceptance Criteria:**

- **Given** Admin đã đăng nhập
- **When** Admin truy cập module quản trị và xem lịch sử hoạt động
- **Then** Danh sách hoạt động được hiển thị theo người dùng, thời gian, hành động (FR67)

### Story 9.2: System hiển thị confirmation trước khi xóa

Là một Người dùng,
Tôi muốn được xác nhận trước khi xóa dữ liệu,
Để tôi tránh xóa nhầm.

**Acceptance Criteria:**

- **Given** Người dùng bấm nút xóa
- **When** Hệ thống hiển thị hộp thoại xác nhận
- **Then** Người dùng phải xác nhận trước khi dữ liệu bị xóa (FR68)

### Story 9.3: Soft delete thay vì hard delete

Là một Người dùng,
Tôi muốn dữ liệu bị xóa được đánh dấu là đã xóa thay vì xóa vĩnh viễn,
Để tôi có thể khôi phục nếu cần.

**Acceptance Criteria:**

- **Given** Người dùng xóa dữ liệu
- **When** Dữ liệu bị xóa
- **Then** Dữ liệu được soft-delete (deleted_at timestamp) thay vì xóa vĩnh viễn (FR69)

---

## Epic 10: UX & Design System

**Epic Goal:** Triển khai design tokens, components và responsive UI theo UX spec.

### Story 10.1: Triển khai Design System (Colors, Typography, Spacing)

Là một Developer,
Tôi muốn triển khai Design System theo UX spec,
Để đảm bảo UI nhất quán trên toàn app.

**Acceptance Criteria:**

- **Given** UX spec đã có color palette (Hoa Sen), typography, spacing tokens
- **When** Developer triển khai các tokens vào Tailwind config
- **Then** Design tokens được áp dụng nhất quán

### Story 10.2: Triển khai reusable UI components

Là một Developer,
Tôi muốn triển khai các reusable components (Button, Input, Card, Modal, Table),
Để đảm bảo tính tái sử dụng và nhất quán.

**Acceptance Criteria:**

- **Given** UI components đã được defined trong UX spec
- **When** Developer triển khai các components trong src/components/ui/
- **Then** Components có thể được tái sử dụng trong toàn app

### Story 10.3: Triển khai Confirmation Dialog component

Là một Developer,
Tôi muốn triển khai ConfirmActions component theo UX spec,
Để đảm bảo UX nhất quán cho các action cần xác nhận.

**Acceptance Criteria:**

- **Given** FR68 yêu cầu confirmation trước khi xóa
- **When** Developer triển khai ConfirmActions component
- **Then** Mọi action xóa đều có confirmation dialog nhất quán

### Story 10.4: Triển khai StatusMessage và EmptyState components

Là một Developer,
Tôi muốn triển khai StatusMessage và EmptyState components,
Để đảm bảo UX nhất quán cho trạng thái hiển thị.

**Acceptance Criteria:**

- **Given** UX spec yêu cầu các components này
- **When** Developer triển khai StatusMessage và EmptyState
- **Then** Các trạng thái (success, error, empty) hiển thị nhất quán

### Story 10.5: Triển khai responsive design (375px+)

Là một Developer,
Tôi muốn triển khai responsive design cho mobile,
Để app hoạt động trên thiết bị từ 375px trở lên.

**Acceptance Criteria:**

- **Given** NFR yêu cầu responsive từ 375px
- **When** Developer triển khai responsive breakpoints
- **Then** App hiển thị tốt trên mobile và desktop
- **And** Tuân thủ WCAG 2.1 AA (FR xem trước)

### Story 10.6: Triển khai Evaluation và Attendance form UX

Là một Developer,
Tôi muốn triển khai Evaluation Form và Attendance Form theo UX spec,
Để đảm bảo UX nhất quán cho việc đánh giá và điểm danh.

**Acceptance Criteria:**

- **Given** UX spec đã define Evaluation Form (scale 1-3 dropdown, comments input) và Attendance Form (present/absent dropdown, lý do vắng input)
- **When** Developer triển khai forms
- **Then** Forms hoạt động đúng UX spec

---

## Summary

**Total: 10 Epics, ~46 Stories**

| Epic | Stories Count |
|------|---------------|
| Epic 1: Auth & User Management | 6 |
| Epic 2: Family & Student Management | 8 |
| Epic 3: Program & Group Management | 5 |
| Epic 4: Session Scheduling | 4 |
| Epic 5: Care Team Scheduling | 3 |
| Epic 6: Session Preparation | 4 |
| Epic 7: Attendance & Assessment | 6 |
| Epic 8: Reports & Analytics | 6 |
| Epic 9: Admin & Security | 3 |
| Epic 10: UX & Design System | 6 |

---

**Tất cả epics và stories đã được tạo!**

**Bạn muốn?**

- **[C] Confirm All** - Xác nhận hoàn thành và tiếp tục bước tiếp theo
- **[E] Edit** - Thay đổi gì đó trong stories