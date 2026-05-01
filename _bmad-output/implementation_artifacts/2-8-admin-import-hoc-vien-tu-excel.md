---
story_id: 2-8
story_name: Admin import học viên từ Excel
epic_id: 2
epic_name: Family & Student Management
priority: medium
status: in-progress
assigned_to: developer
created_date: 2026-04-30
---

## User Story

Là một Admin,
Tôi muốn import học viên từ file Excel,
Để tôi có thể nhanh chóng thêm nhiều học viên cùng lúc.

## Acceptance Criteria

- **Given** Admin đã đăng nhập
- **When** Admin tải lên file Excel với dữ liệu học viên
- **Then** Hệ thống parse và import dữ liệu
- **And** Hiển thị kết quả import (thành công/lỗi)

## Implementation

- Upload Excel file (xlsx, xls)
- Parse using xlsx library
- Validate required fields
- Bulk insert to students table

---
status: done

## Implementation Complete
- ✅ Excel upload UI in /students page
- ✅ xlsx library for parsing
- ✅ Validate name required
- ✅ Bulk insert
- ✅ Build pass