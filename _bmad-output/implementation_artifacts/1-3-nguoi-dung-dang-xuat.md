---
story_id: 1-3
story_name: Người dùng đăng xuất
epic_id: 1
epic_name: Authentication & User Management
priority: high
status: done

---

## Verification

All acceptance criteria met via Story 1.2 implementation:
- ✅ Logout button in dashboard header
- ✅ signOut() clears session via AuthContext
- ✅ Redirect to /login after logout
- ✅ Middleware protects routes when logged out