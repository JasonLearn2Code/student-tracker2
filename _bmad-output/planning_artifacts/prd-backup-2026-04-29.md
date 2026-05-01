---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-02b-vision
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-05-domain
  - step-06-innovation
  - step-07-project-type
  - step-08-scoping
  - step-09-functional
inputDocuments:
  - product-brief.md
workflowType: 'prd'
classification:
  projectType: web_app
  domain: education
  complexity: medium
  projectContext: greenfield
---
vision:
  what_makes_special: "Quản lý tại 1 nơi + phối hợp trên cùng 1 hệ thống. Xem/đánh giá mọi lúc mọi nơi (laptop hoặc điện thoại). Dữ liệu đồng bộ, không lo nhập lộn xộn."
  core_insight: "Excel rời rạc → Centralized system. Đánh giá Zalo rời rạc → Tổng hợp về 1 chỗ."
  value_proposition: "App giúp việc quản lý học viên dễ dàng, hiệu quả, nhanh chóng, kịp thời."
  problem_real: "Excel nhiều file, mỗi người nhập 1 kiểu → thiếu đồng nhất. Đánh giá rời rạc (Zalo) → không tổng hợp được. Báo cáo tốn thời gian xử lý lại dữ liệu."
  why_now: "Cần thiết để rút ngắn thời gian quản lý."

# Product Requirements Document - Quản lý học viên

**Author:** JASON
**Date:** 2026-04-29

## Executive Summary

Quản lý học viên là web app giúp quản lý học viên và theo dõi hành trình học tập cho mô hình Gia đình chia sẻ — nơi chia sẻ Vốn sống Trí tuệ.

### What Makes This Special

Tập trung hóa — tất cả dữ liệu tại 1 nơi, real-time, đồng bộ. Mọi người cùng làm việc trên 1 hệ thống. Xem trên laptop hoặc điện thoại — mọi lúc mọi nơi. Người chia sẻ + Kíp chăm sóc đánh giá → tổng hợp về 1 chỗ.

Core Insight: Excel + Zalo rời rạc → Centralized system

## Project Classification

| Thuộc tính | Giá trị |
|-----------|--------|
| Project Type | Web app |
| Domain | Education |
| Complexity | Medium |
| Project Context | Greenfield |
| Timeline | 1 ngày |

## Success Criteria

### User Success

- App chạy trên web, responsive trên laptop và mobile
- Admin tạo được tài khoản cho tất cả vai trò
- Gia đình chia sẻ quản lý được chương trình, học viên, lịch, điểm danh
- Tổng hợp được đánh giá của học viên từ nhiều nguồn
- Tạo được báo cáo: danh sách học viên theo buổi, vắng, hệ thống tâm đạo
- Export Excel cho các báo cáo
- Import data từ Excel

### Business Success

- Timeline hoàn thành: 1 ngày
- Thay thế hoàn toàn Excel hiện tại
- Giảm thời gian quản lý

### Technical Success

- Web app (không mobile app)
- Cloud-hosted
- Real-time data sync

### Measurable Outcomes

- [ ] App chạy web, responsive
- [ ] Admin tạo tài khoản OK
- [ ] Gia đình chia sẻ CRUD OK
- [ ] Tổng hợp đánh giá OK
- [ ] Báo cáo OK
- [ ] Export Excel OK
- [ ] Import Excel OK

## Product Scope

### MVP

Quản lý tài khoản và phân quyền, quản lý Gia đình chia sẻ/Học viên/Người giúp, quản lý Chương trình học/Nhóm học, tạo Lịch học + điểm danh, tạo Buổi chăm sóc + điểm danh, đánh giá học viên, báo cáo, export Excel, import Excel.

### Growth (Post-MVP)

- Dashboard thống kê chi tiết
- Tự động gửi tin nhắn Zalo

### Vision (Future)

-

## User Journeys

| # | User Type | Journey |
|---|----------|---------|
| 1 | Admin | Thiết lập hệ thống lần đầu |
| 2 | Gia đình chia sẻ | Quản lý học viên |
| 3 | Gia đình chia sẻ | Tạo lịch học + gắn Người chia sẻ |
| 4 | Người chia sẻ | Xem buổi học tiếp theo + xem đánh giá học viên (trước buổi học) |
| 5 | Gia đình chia sẻ | Đánh giá tổng quan buổi học + điểm danh (sau buổi học) |
| 6 | Người chia sẻ | Đánh giá học viên sau buổi học |
| 7 | Kíp chăm sóc | Tạo lịch chăm sóc (chọn ds học viên) |
| 8 | Kíp chăm sóc | Xem buổi chăm sóc tiếp theo + xem đánh giá học viên (trước buổi chăm sóc) |
| 9 | Kíp chăm sóc | Điểm danh + đánh giá học viên sau buổi chăm sóc |
| 10 | Gia đình chia sẻ | Xem báo cáo học viên vắng → sắp xếp lịch bù |
| 11 | Gia đình chia sẻ | Xem báo cáo hệ thống tâm đạo >= 3 người → export Excel |
| 12 | Gia đình chia sẻ | Xem báo cáo học viên đủ buổi → ghép nhóm mới |

### Journey 1: Admin - Thiết lập hệ thống lần đầu

- **Opening:** Admin nhận yêu cầu setup cho Gia đình chia sẻ
- **Action:** Đăng nhập → Tạo 1 record Gia đình chia sẻ mới trên hệ thống → Tạo tài khoản cho Gia đình chia sẻ → Tạo tài khoản Người chia sẻ → Tạo tài khoản Kíp chăm sóc
- **Climax:** Truy cập Dashboard xem ai đã đăng nhập, tần suất sử dụng
- **Resolution:** Mọi người có tài khoản để sử dụng

### Journey 2: Gia đình chia sẻ - Quản lý học viên

- **Opening:** Gia đình chia sẻ muốn khai báo học viên mới
- **Action:** Đăng nhập → Thêm học viên (tên, tuổi, SĐT, người giúp...) → Gắn vào nhóm học → Gắn Kíp chăm sóc
- **Climax:** Xem danh sách học viên gia đình mình, theo dõi ai đang học chương trình nào
- **Resolution:** Quản lý được học viên, lịch học, điểm danh

### Journey 3: Gia đình chia sẻ - Tạo lịch học

- **Opening:** Gia đình chia sẻ cần tạo lịch học cho nhóm
- **Action:** Tạo lịch học → Chọn ngày, giờ → Chọn chương trình → Chọn chủ đề → Gắn Người chia sẻ → Chọn nhóm học → Chọn học viên cần bù lịch (tương ứng với chủ đề đã chọn, tick chọn từng người trong danh sách học viên vắng)
- **Climax:** Save lịch → Admin, Gia đình chia sẻ, Người chia sẻ thấy được lịch
- **Resolution:** Lịch học ready, Người chia sẻ chuẩn bị

### Journey 4: Người chia sẻ - Chuẩn bị trước buổi học

- **Opening:** Trước buổi học, Người chia sẻ muốn chuẩn bị
- **Action:** Đăng nhập → Xem lịch học tiếp theo → Xem nhóm mình phụ trách → Bấm thẻ học viên → Xem toàn bộ đánh giá của Người chia sẻ, Kíp chăm sóc từ trước tới giờ
- **Climax:** Xem được lịch sử đánh giá → Biết để chuẩn bị
- **Resolution:** Chuẩn bị hiệu quả, giúp học viên tốt nhất

### Journey 5: Gia đình chia sẻ - Sau buổi học

- **Opening:** Buổi học kết thúc, Gia đình chia sẻ cần đánh giá
- **Action:** Đăng nhập → Vào buổi học → Đánh giá tổng quan buổi học → Cập nhật điểm danh (tham gia/vắng + lý do) cho từng học viên
- **Climax:** Hoàn thành điểm danh → Save
- **Resolution:** Lưu được điểm danh → Admin, Gia đình chia sẻ, Người chia sẻ xem được

### Journey 6: Người chia sẻ - Đánh giá sau buổi học

- **Opening:** Sau buổi học, Người chia sẻ muốn đánh giá học viên
- **Action:** Đăng nhập → Vào buổi học → Đánh giá từng học viên (nắm chắc, ứng dụng, giải quyết vấn đề)
- **Climax:** Hoàn thành đánh giá → Save
- **Resolution:** Đánh giá được lưu vào hệ thống, Kíp chăm sóc xem được

### Journey 7: Kíp chăm sóc - Tạo lịch chăm sóc

- **Opening:** Kíp chăm sóc muốn tạo lịch chăm sóc cho học viên
- **Action:** Đăng nhập → Chọn loại (chăm sóc cá nhân / giải quyết vấn đề) → Tạo lịch chăm sóc → Chọn ngày, giờ → Chọn ds học viên (5-7 người)
- **Climax:** Save lịch → Admin, Gia đình chia sẻ, Kíp chăm sóc đó thấy được lịch
- **Resolution:** Lịch chăm sóc ready

### Journey 8: Kíp chăm sóc - Chuẩn bị trước buổi chăm sóc

- **Opening:** Trước buổi chăm sóc, Kíp chăm sóc muốn chuẩn bị
- **Action:** Đăng nhập → Xem lịch chăm sóc tiếp theo → Xem danh sách học viên mình phụ trách → Bấm thẻ học viên → Xem toàn bộ đánh giá của Người chia sẻ, Kíp chăm sóc từ trước tới giờ
- **Climax:** Xem được lịch sử đánh giá → Biết để chuẩn bị
- **Resolution:** Chuẩn bị hiệu quả, giúp học viên tốt nhất

### Journey 9: Kíp chăm sóc - Sau buổi chăm sóc

- **Opening:** Buổi chăm sóc kết thúc, Kíp chăm sóc cần điểm danh và đánh giá
- **Action:** Đăng nhập → Vào buổi chăm sóc → Cập nhật điểm danh (tham gia/vắng + lý do) → Đánh giá từng học viên
- **Climax:** Hoàn thành điểm danh + đánh giá → Save
- **Resolution:** Lưu được điểm danh và đánh giá, Gia đình chia sẻ xem được

### Journey 10: Gia đình chia sẻ - Báo cáo học viên vắng

- **Opening:** Gia đình chia sẻ muốn xem học viên nào vắng để sắp xếp bù
- **Action:** Đăng nhập → Vào Báo cáo → Danh sách học viên vắng (liệt kê gom nhóm theo từng chủ đề/buổi học)
- **Resolution:** Xử lý kịp thời các học viên thiếu buổi

### Journey 11: Gia đình chia sẻ - Báo cáo hệ thống tâm đạo

- **Opening:** Gia đình chia sẻ muốn xem học viên có hệ thống tâm đạo >= 3 người
- **Action:** Đăng nhập → Vào Báo cáo → Hệ thống tâm đạo >= 3 người → Export Excel
- **Resolution:** Xem được danh sách, export báo cáo

### Journey 12: Gia đình chia sẻ - Báo cáo học viên đủ buổi → ghép nhóm mới

- **Opening:** Gia đình chia sẻ muốn tìm học viên đủ buổi để ghép nhóm mới
- **Action:** Đăng nhập → Vào Báo cáo → Chọn các chủ đề/buổi học (checkbox) → Lọc học viên đủ buổi + trạng thái "Còn theo học" → Ghép thành nhóm mới
- **Resolution:** Tạo nhóm mới để tiếp tục theo dõi

### User Stories bổ sung

### Story 13: Login/Logout

- **Opening:** Người dùng cần đăng nhập để sử dụng hệ thống
- **Action:** Đăng nhập bằng username/password → Thành công → Vào trang chính / Thất bại → Hiện thông báo lỗi
- **Pre-condition:** User đã có tài khoản
- **Post-condition:** User đã login vào hệ thống
- **Acceptance criteria:** Đăng nhập thành công với đúng credentials; Hiện lỗi khi sai credentials

### Story 14: Quên mật khẩu

- **Opening:** Người dùng quên mật khẩu
- **Action:** Click "Quên mật khẩu" → Nhập email → Nhận link reset → Đặt mật khẩu mới
- **Post-condition:** User có thể đăng nhập với mật khẩu mới
- **Acceptance criteria:** Reset thành công, đăng nhập được với mật mới

### Story 15: Xem profile của mình

- **Opening:** Người dùng muốn xem thông tin của mình
- **Action:** Vào Profile → Xem thông tin cá nhân, vai trò
- **Post-condition:** Hiển thị thông tin user
- **Acceptance criteria:** Hiển thị đúng thông tin user đang login

### Story 16: Đổi mật khẩu

- **Opening:** Người dùng muốn đổi mật khẩu
- **Action:** Vào Profile → Đổi mật khẩu → Nhập mật khẩu cũ + mới → Save
- **Post-condition:** Mật khẩu đã được cập nhật
- **Acceptance criteria:** Đổi mật khẩu thành công; Mật khẩu mới phải đủ 8 ký tự

### Story 17: Sửa/Xóa học viên

- **Opening:** Gia đình chia sẻ cần chỉnh sửa hoặc xóa học viên
- **Action:** Vào danh sách học viên → Sửa thông tin → Save HOẶC Xóa → Confirm → Hoàn thành
- **Post-condition:** Thông tin học viên đã được cập nhật hoặc bị xóa
- **Acceptance criteria:** Sửa lưu được; Xóa hiện confirm trước khi xóa

### Story 19: Sửa/Xóa đánh giá (Người chia sẻ)

- **Opening:** Người chia sẻ muốn sửa hoặc xóa đánh giá đã tạo
- **Action:** Vào buổi học đã đánh giá → Sửa đánh giá → Save HOẶC Xóa đánh giá → Confirm
- **Pre-condition:** User là Người chia sẻ và đã có đánh giá trước đó
- **Post-condition:** Đánh giá đã được cập nhật hoặc bị xóa
- **Acceptance criteria:** Sửa lưu được; Xóa hiện confirm trước khi xóa

### Story 20: Sửa/Xóa đánh giá (Kíp chăm sóc)

- **Opening:** Kíp chăm sóc muốn sửa hoặc xóa đánh giá đã tạo
- **Action:** Vào buổi chăm sóc đã đánh giá → Sửa đánh giá → Save HOẶC Xóa đánh giá → Confirm
- **Pre-condition:** User là Kíp chăm sóc và đã có đánh giá trước đó
- **Post-condition:** Đánh giá đã được cập nhật hoặc bị xóa

### Story 21: Sửa/Xóa lịch chăm sóc (Kíp chăm sóc)

- **Opening:** Kíp chăm sóc muốn sửa hoặc hủy lịch chăm sóc đã tạo
- **Action:** Vào danh sách lịch chăm sóc → Sửa lịch → Save HOẶC Hủy lịch → Confirm
- **Pre-condition:** User là Kíp chăm sóc và đã có lịch chăm sóc trước đó
- **Post-condition:** Lịch chăm sóc đã được cập nhật hoặc bị hủy
- **Acceptance criteria:** Sửa lưu được; Hủy hiện confirm trước khi hủy

### Story 22: Xem/Sửa thông tin học viên

- **Opening:** Gia đình chia sẻ muốn xem/sửa thông tin học viên
- **Action:** Vào danh sách học viên → Click tên học viên → Xem chi tiết → Sửa các trường → Save
- **Thông tin hiển thị:** Năm sinh, số điện thoại, trạng thái (đang học, tạm dừng, dừng & trả sách), Người giúp, Kíp chăm sóc cá nhân, Kíp giải quyết vấn đề, nhóm học, thông tin bổ sung (free text), hệ thống tâm đạo trực tiếp và gián tiếp
- **Post-condition:** Thông tin học viên đã được cập nhật
- **Acceptance criteria:** Hiển thị đầy đủ thông tin; Save thành công

### Story 23: Xem danh sách nhóm học và chi tiết học viên

- **Opening:** Gia đình chia sẻ muốn xem các nhóm học và học viên trong nhóm
- **Action:** Vào danh sách nhóm → Click tên nhóm → Xem danh sách học viên → Click tên học viên → Xem chi tiết (thông tin, hành trình & kết quả học, hệ thống tâm đạo trực tiếp & gián tiếp)
- **Post-condition:** Hiển thị danh sách nhóm và chi tiết học viên
- **Acceptance criteria:** Click vào bất kỳ thẻ học viên nào đều thấy đầy đủ thông tin

### Story 24: Module Hệ thống tâm đạo

- **Opening:** Gia đình chia sẻ muốn xem và quản lý hệ thống tâm đạo
- **Action:** Vào module Hệ thống tâm đạo → Tìm kiếm theo tên LỌC theo số lượng (trực tiếp/gián tiếp/tất cả) ít nhất → Click thẻ học viên → Xem hierarchy chi tiết nhiều cấp
- **Post-condition:** Hiển thị hệ thống tâm đạo theo sơ đồ hierarchy
- **Acceptance criteria:** Tìm kiếm đúng; Lọc đúng; Hiển thị hierarchy đầy đủ

### Story 25: Quản lý chương trình học và chủ đề/buổi học

- **Opening:** Gia đình chia sẻ muốn tạo/sửa/xóa chương trình học và sắp xếp thứ tự
- **Action:** Vào quản lý chương trình → Tạo/Chọn chương trình → Thêm/Sửa/Xóa chủ đề → Sắp xếp thứ tự (drag drop hoặc arrow up/down) → Save
- **Post-condition:** Chương trình và thứ tự đã được cập nhật
- **Acceptance criteria:** Tạo/sửa/xóa thành công; Thứ tự cập nhật tương ứng trên dropdown chọn chương trình/buổi học

### Story 18: Import từ Excel

- **Opening:** Admin muốn import dữ liệu học viên từ Excel
- **Action:** Vào Import → Chọn file Excel → Map columns → Validate → Import → Xem kết quả
- **Post-condition:** Dữ liệu được import vào hệ thống
- **Acceptance criteria:** Import thành công; Hiện lỗi nếu data không hợp lệ

## Project Scoping

## UX Specifications

### Evaluation Form UI

| Tiêu chí | Options |
|----------|--------|
| Scale | 1-3: "Cần trợ thêm", "Theo kịp bài", "Nhận được tốt" (dạng dropdown list) |
| Input | Dropdown để chọn |
| Comments | Text input cho thêm nhận xét |

### Attendance Form UI

| Trạng thái | UX |
|------------|-----|
| Present/Absent | Dropdown chọn |
| Lý do vắng | Text input (hiện khi chọn Absent) |

### Export Excel UX

| Action | UX |
|--------|-----|
| Preview | Hiện preview trước khi download |
| Download | Click export → Download file |

### Đánh giá học viên UX

| Action | UX |
|--------|-----|
| Xem đánh giá | Click vào tên học viên → Popup/Page hiển thị đánh giá |

### Strategy & Philosophy

| Area | Chi tiết |
|------|--------|
| Approach | Single Release |
| Timeline | 1 ngày |
| Phased | Không |

### Complete Feature Set

**Core User Journeys Supported (MVP):** Tất cả 12 journeys (1-12), trừ những features Dashboard

**Must-Have Capabilities (MVP):**
- Quản lý tài khoản + phân quyền
- Quản lý Gia đình chia sẻ, Học viên, Người giúp
- Quản lý Chương trình học, Nhóm học
- Lịch học + điểm danh
- Buổi chăm sóc + điểm danh
- Đánh giá học viên
- Báo cáo (vắng, tâm đạo, đủ buổi) + export Excel
- Import Excel

**Nice-to-Have Capabilities (Growth):**
- Dashboard thống kê chi tiết
- Tự động gửi tin nhắn Zalo

### Risk Mitigation Strategy

| Risk Type | Mitigation |
|-----------|-----------|
| Technical | Timeline ngắn - ưu tiên features cốt lõi |
| Market | Xác định rõ MVP scope |
| Resource | Single developer có thể hoàn thành |

## Web App Specific Requirements

### Project-Type Overview

Web app quản lý học viên nội bộ cho Gia đình chia sẻ — internal tool, không cần public SEO.

### Technical Architecture Considerations

| Area | Requirement |
|------|-------------|
| Browser Support | Chrome, Safari, Edge (latest versions) |
| Architecture | MPA hoặc simple SPA |
| Real-time | Cần real-time data sync |
| Responsive | Responsive trên laptop và mobile |
| Performance | Tốc độ tải nhanh, UX mượt |
| Accessibility | Basic accessibility |

### Skip Sections

- SEO (không cần cho internal tool)
- Native features
- CLI commands

## Functional Requirements

### 1. Quản lý người dùng

| FR# | Capability |
|-----|------------|
| FR1 | Admin có thể tạo tài khoản người dùng với các vai trò (Gia đình chia sẻ, Người chia sẻ, Kíp chăm sóc) |
| FR1a | Admin có thể initial setup (tạo admin account đầu tiên) |
| FR2 | Admin có thể gán nhiều vai trò cho 1 tài khoản người dùng |
| FR3 | Admin có thể xem tất cả tài khoản người dùng và thống kê sử dụng |
| FR4 | Người dùng có thể đăng nhập bằng username/password |
| FR4a | Password policy (min 8 ký tự) |
| FR5 | Người dùng có thể xem vai trò được gán của mình |
| FR5a | Người dùng có thể đăng xuất |
| FR5b | Người dùng có thể đổi mật khẩu |
| FR5c | Người dùng có thể reset mật khẩu khi quên |
| FR5d | Người dùng phải đổi password lần đầu đăng nhập |

### 2. Quản lý Gia đình chia sẻ

| FR# | Capability |
|-----|------------|
| FR6 | Admin có thể tạo/sửa/xóa bản ghi Gia đình chia sẻ |
| FR7 | Gia đình chia sẻ có thể xem học viên trong gia đình mình |
| FR8a | Gia đình chia sẻ có thể quản lý chương trình cho gia đình mình |
| FR8b | Gia đình chia sẻ có thể quản lý học viên cho gia đình mình |
| FR8c | Gia đình chia sẻ có thể quản lý lịch cho gia đình mình |

### 3. Quản lý học viên

| FR# | Capability |
|-----|------------|
| FR9 | Gia đình chia sẻ có thể tạo/sửa/xóa bản ghi học viên |
| FR10 | Gia đình chia sẻ có thể gán học viên vào nhóm học |
| FR11 | Gia đình chia sẻ có thể gán Kíp chăm sóc cá nhân và Kíp giải quyết vấn đề cho học viên |
| FR12 | Gia đình chia sẻ có thể xem hồ sơ học viên bao gồm tất cả đánh giá |
| FR12a | Gia đình chia sẻ có thể tìm kiếm và lọc học viên |

### 4. Quản lý Chương trình & Nhóm học

| FR# | Capability |
|-----|------------|
| FR13 | Gia đình chia sẻ có thể tạo/sửa/xóa chương trình học |
| FR14 | Gia đình chia sẻ có thể tạo/sửa/xóa chủ đề/buổi học trong chương trình |
| FR15 | Gia đình chia sẻ có thể tạo/sửa/xóa nhóm học |
| FR16 | Gia đình chia sẻ có thể gán học viên vào nhóm học cũng như đổi gán học viên sang nhóm học khác |
| FR16a | Gia đình chia sẻ có thể bulk assign students to groups (gán học viên vào nhiều nhóm cùng lúc) |

### 5. Quản lý Lịch học

| FR# | Capability |
|-----|------------|
| FR17 | Gia đình chia sẻ có thể tạo lịch học cho nhóm học |
| FR17a | Admin/Gia đình chia sẻ có thể sửa lịch học đã tạo |
| FR17b | Admin/Gia đình chia sẻ có thể hủy lịch học đã tạo |
| FR18 | Gia đình chia sẻ có thể gán Người chia sẻ vào lịch học (buổi học) |
| FR18a | System có thể gửi thông báo cho Người chia sẻ khi được gán vào lịch học (buổi học) |
| FR19 | Admin, Gia đình chia sẻ, Người chia sẻ có thể xem lịch học |
| FR20 | Người chia sẻ có thể xem các buổi học tiếp theo của nhóm mình |
| FR20a | Người chia sẻ có thể xem danh sách học viên tham gia buổi học tiếp theo |

### 6. Điểm danh & Đánh giá

| FR# | Capability |
|-----|------------|
| FR21a | Gia đình chia sẻ có thể cập nhật trạng thái điểm danh (tham gia/vắng) sau buổi học |
| FR21b | Gia đình chia sẻ có thể nhập lý do vắng |
| FR22 | Người chia sẻ có thể đánh giá học viên sau buổi học |
| FR22a | Người chia sẻ có thể bấm vào thẻ tên học viên để xem tất cả đánh giá từ trước tới giờ của học viên trước khi vào lịch học (buổi học) |
| FR23 | Kíp chăm sóc có thể tạo lịch chăm sóc cho danh sách học viên được chọn |
| FR24 | Kíp chăm sóc có thể xem các buổi chăm sóc tiếp theo |
| FR24a | Kíp chăm sóc có thể xem danh sách học viên tham gia buổi chăm sóc tiếp theo |
| FR25 | Kíp chăm sóc có thể cập nhật điểm danh và đánh giá sau buổi chăm sóc |
| FR25a | Kíp chăm sóc có thể bấm vào thẻ tên học viên để xem tất cả đánh giá từ trước tới giờ của học viên trước khi vào buổi chăm sóc |
| FR26a | Admin có thể xem tất cả bản ghi điểm danh |
| FR26b | Gia đình chia sẻ có thể xem bản ghi điểm danh của gia đình mình |
| FR26c | Người chia sẻ có thể xem bản ghi điểm danh của buổi mình phụ trách |

### 7. Lịch sử học viên

| FR# | Capability |
|-----|------------|
| FR27 | Người chia sẻ có thể xem tất cả đánh giá của học viên tham gia buổi mình phụ trách |
| FR28 | Kíp chăm sóc có thể xem tất cả đánh giá của học viên mình phụ trách |
| FR29 | Gia đình chia sẻ có thể xem tất cả đánh giá của học viên trong gia đình mình |

### 8. Báo cáo

| FR# | Capability |
|-----|------------|
| FR30 | Gia đình chia sẻ có thể xem báo cáo học viên vắng |
| FR30a | Gia đình chia sẻ có thể tạo lịch bù cho học viên vắng |
| FR31 | Gia đình chia sẻ có thể xem báo cáo hệ thống tâm đạo (>=3 người, trực tiếp/gián tiếp/tổng) |
| FR32 | Gia đình chia sẻ có thể export báo cáo ra Excel |
| FR33 | Gia đình chia sẻ có thể xem báo cáo học viên đã học đủ các buổi học cụ thể |
| FR34 | Gia đình chia sẻ có thể tạo nhóm mới từ học viên đủ điều kiện |

### 9. Import dữ liệu

| FR# | Capability |
|-----|------------|
| FR35 | Admin có thể import dữ liệu học viên từ file Excel |
| FR36 | System có thể map cột Excel vào các trường học viên |
| FR36a | System có thể validate dữ liệu khi import (trùng lặp, format sai) |

### 10. Audit Trail

| FR# | Capability |
|-----|------------|
| FR37 | Admin có thể xem lịch sử hoạt động (ai làm gì, khi nào) |
| FR37a | System hiển thị confirmation trước khi xóa |
| FR37b | Soft delete thay vì hard delete |