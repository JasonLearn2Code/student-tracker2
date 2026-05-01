---
story_id: 4-3
story_name: Người dùng xem lịch học
epic_id: 4
epic_name: Session Scheduling
priority: high
status: done

## AC
- Given: Người dùng đã đăng nhập
- When: Người dùng truy cập trang lịch học
- Then: Lịch học được hiển thị theo ngày/tháng

## Implementation
- GET /api/schedules returns all accessible schedules
- Calendar view in UI

---
status: done

## Implementation Complete
- ✅ GET schedules by role
- ✅ Calendar/table view in UI
- ✅ Build pass