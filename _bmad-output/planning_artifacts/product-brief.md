# Product Brief: Quản lý học viên

## Tóm tắt điều hành

**Quản lý học viên** là web app giúp quản lý học viên, hành trình học tập và kết quả học tập cho mô hình Gia đình chia sẻ — nơi chia sẻ Vốn sống Trí tuệ miễn phí qua các buổi học và chăm sóc.

Hiện tại, việc quản lý học viên đang dùng Excel lộn xộn, thiếu master data đồng nhất, không theo dõi được hành trình và kết quả học tập. App sẽ thay thế bằng hệ thống centralized, đồng thời cho phép import data từ Excel hiện có.

Đây là MVP với timeline 1 ngày — ưu tiên quản lý tài khoản, chương trình học, học viên, lịch học/chăm sóc, đánh giá và báo cáo.

## Vấn đề

**1. Dữ liệu lộn xộn, không đồng nhất**
- File Excel nhiều người edit, thiếu chuẩn, thiếu thông tin
- Không có master data — mỗi người nhập kiểu riêng

**2. Không theo dõi được hành trình học tập**
- Không biết học viên đã học những gì, tiến độ thế nào
- Không tổng hợp được đánh giá từ nhiều người (Người chia sẻ, Kíp chăm sóc)

**3. Không theo dõi được kết quả học tập**
- Không biết học viên có nắm chắc dữ liệu Trí tuệ, ứng dụng được vào cuộc sống, giải quyết được vấn đề chưa
- Không có cách nhìn tổng thể để phối hợp hỗ trợ

**4. Ghép nhóm, lên lịch thủ công**
- Gia đình chia sẻ phải ghép nhóm, tạo lịch bằng tay, theo dõi điểm danh thủ công

## Giải pháp

Web app với các chức năng:

| Vai trò | Chức năng |
|--------|----------|
| **Admin** | Tạo/quản lý tài khoản, theo dõi usage, xem báo cáo, **xem tất cả học viên** |
| **Gia đình chia sẻ** | Quản lý chương trình, học viên, lịch, điểm danh, báo cáo, xem học viên gia đình mình |
| **Người chia sẻ** | Xem **học viên nhóm mình phụ trách**, đánh giá sau buổi học |
| **Kíp chăm sóc** | Tạo lịch chăm sóc, theo dõi, đánh giá học viên |

### Thực thể cần quản lý

- **Gia đình chia sẻ** — thông tin gia đình chủ nhà, địa chỉ
- **Học viên** — thông tin cá nhân, người giúp, tình trạng học tập
- **Người giúp** — người bảo lãnh học viên (1 học viên = 1 người giúp)
- **Chương trình học** — tập các buổi học/chủ đề
- **Nhóm học** — nhóm cố định 10-15 người
- **Lịch học** — lịch cụ thể cho 1 buổi học (nhóm 10-15 người). Kíp trợ chọn nhóm học → hệ thống tự gắn thành viên.
- **Buổi chăm sóc** — lịch cụ thể cho 1 buổi chăm sóc (nhóm 5-7 người)
- **Đánh giá** — đánh giá từng buổi học/chăm sóc

## Điểm khác biệt

**1. Mô hình đặc thù**
- Chỉ có ở Gia đình chia sẻ — không phải LMS hay CRM thông thường
- Có khái niệm Người giúp (hệ thống tâm đạo), Kíp chăm sóc cá nhân + Kíp giải quyết vấn đề

**2. Đánh giá đa chiều**
- Người chia sẻ và Kíp chăm sóc đánh giá riêng cho từng học viên
- Tổng hợp về 1 chỗ để thấy sự tăng trưởng

**3. Import từ Excel**
- Thiết kế template Excel sau khi app hoàn thiện
- Cho phép import data cũ, chuẩn hóa vào hệ thống

## Đối tượng phục vụ

| Người dùng | Nhu cầu |
|------------|---------|
| **Admin** | Quản lý tài khoản, theo dõi usage, xuất báo cáo |
| **Gia đình chia sẻ** | Quản lý chương trình, học viên, lịch, điểm danh, báo cáo |
| **Người chia sẻ** | Xem học viên nhóm mình, đánh giá sau buổi học |
| **Kíp chăm sóc** | Tạo lịch chăm sóc, theo dõi, đánh giá học viên |

## Tiêu chí thành công

- [ ] App chạy trên web, responsive trên laptop và mobile
- [ ] Admin tạo được tài khoản cho tất cả vai trò
- [ ] Gia đình chia sẻ quản lý được chương trình, học viên, lịch, điểm danh
- [ ] Tổng hợp được đánh giá của học viên từ nhiều nguồn
- [ ] Tạo được báo cáo: danh sách học viên theo buổi, học viên vắng, hệ thống tâm đạo
- [ ] Export Excel cho các báo cáo
- [ ] Import data từ Excel

## Phạm vi

### Trong phạm vi (MVP)

- Quản lý tài khoản và phân quyền
- Quản lý Gia đình chia sẻ, Học viên, Người giúp
- Quản lý Chương trình học, Nhóm học
- Tạo Lịch học + điểm danh
- Tạo Buổi chăm sóc + điểm danh
- Đánh giá học viên sau buổi học/chăm sóc
- Báo cáo (danh sách học viên theo buổi, vắng, hệ thống tâm đạo)
- Export Excel
- Import từ Excel

### Ngoài phạm vi

- Thanh toán
- Chat/tin nhắn
- Mobile app (chỉ web)
- Học viên tự đăng ký

## Tầm nhìn

Nếu thành công, mở rộng:
- **Tự động gửi tin nhắn Zalo** — thông báo lịch học cho học viên theo template soạn sẵn
- **Dashboard** — thống kê chi tiết hơn