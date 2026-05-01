---
story_id: 4-1
story_name: Gia đình tạo lịch học
epic_id: 4
epic_name: Session Scheduling
priority: high
status: done

## AC
- Given: Gia đình đã tạo chương trình và nhóm học
- When: Gia đình tạo lịch học với ngày, giờ, chương trình, chủ đề
- Then: Lịch học được tạo
- And: Gia đình có thể gán Người chia sẻ vào lịch

## Implementation
- schedules table with group_id, program_id, topic_id, scheduled_at
- API POST/GET /api/schedules
- UI at /schedules page

---
status: done

## Implementation Complete
- ✅ Migration: schedules table
- ✅ API: /api/schedules
- ✅ UI: /schedules page
- ✅ Build pass