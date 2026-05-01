---
story_id: 4-4
story_name: Gia đình sửa/xóa lịch học
epic_id: 4
epic_name: Session Scheduling
priority: medium
status: done

## AC
- Given: Lịch học đã tồn tại
- When: Gia đình sửa thông tin lịch và lưu HOẶC hủy lịch
- Then: Lịch học được cập nhật hoặc bị hủy

## Implementation
- PUT /api/schedules?id=xxx for update
- DELETE /api/schedules?id=xxx for cancel
- Confirmation dialog in UI

---
status: done

## Implementation Complete
- ✅ PUT/DELETE schedules API
- ✅ Edit/Cancel UI with confirmation
- ✅ Build pass