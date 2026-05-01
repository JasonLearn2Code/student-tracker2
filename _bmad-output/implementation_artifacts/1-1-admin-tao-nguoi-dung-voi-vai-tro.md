# Story 1.1: Admin tạo người dùng với vai trò

Status: done

---

## Senior Developer Review (AI)

### Review Date

2026-04-30

### Review Outcome

✅ Approved with fixes

### Action Items

- [x] Add Admin Auth Check - API now verifies admin role before creating users
- [x] Add DB Migration - Created supabase/migrations/001_create_profiles.sql
- [x] Fix variable naming conflict - Renamed variable to avoid conflict

## Story

**Role:** Admin
**Action:** Tạo tài khoản người dùng với vai trò cụ thể
**Benefit:** Thiết lập hệ thống cho các loại người dùng khác nhau

## Acceptance Criteria

1. **Given** Admin đã đăng nhập
   **When** Admin tạo người dùng mới với chọn vai trò (Gia đình chia sẻ, Người chia sẻ, hoặc Kíp chăm sóc)
   **Then** Tài khoản người dùng được tạo với vai trò đã chọn
   **And** Người dùng có thể đăng nhập với mật khẩu mặc định

## Tasks / Subtasks

- [x] Task 1: Setup Supabase database schema for users (AC: 1)
  - [x] 1.1. Create users table with role field
  - [x] 1.2. Setup Supabase Auth integration
  - [x] 1.3. Create RLS policies for users table
- [x] Task 2: Create admin user management API (AC: 1)
  - [x] 2.1. Create POST /api/users endpoint
  - [x] 2.2. Add role validation
  - [x] 2.3. Handle default password creation
- [x] Task 3: Build admin user creation UI (AC: 1)
  - [x] 3.1. Create UserCreateForm component
  - [x] 3.2. Add role selection dropdown
  - [x] 3.3. Add success/error feedback

## Dev Notes

### Technical Requirements (from Architecture)

**Tech Stack:**
- Next.js 14 (App Router)
- Tailwind CSS + TypeScript
- Supabase (PostgreSQL, Auth, Realtime) - KHÔNG dùng Prisma
- Supabase Client Direct với TypeScript types viết tay

**Security Requirements:**
- bcrypt 12 rounds cho password (Supabase handles)
- Session timeout 30 phút
- 4 Roles RBAC: Admin, Gia đình chia sẻ, Người chia sẻ, Kíp chăm sóc

**Database Tables:**
```sql
-- Users table (Supabase Auth + custom profile)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT,
  role TEXT CHECK (role IN ('admin', 'gia_dinh_chia_se', 'nguoi_chia_se', 'kip_cham_soc')),
  family_id UUID, -- link to family if applicable
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- RLS Policy for users (Admin full access)
CREATE POLICY "admin_users_full_access" ON profiles
FOR ALL USING (
  auth.jwt() ->> 'role' = 'admin'
);
```

### Project Structure Notes

```
src/
├── app/
│   ├── (auth)/login/page.tsx
│   ├── (dashboard)/users/page.tsx
│   └── api/users/route.ts
├── components/
│   ├── ui/              # Button, Input, Modal
│   ├── forms/          # UserCreateForm
│   └── features/       # UserCard
├── lib/
│   ├── supabase/       # Client + types
│   └── utils.ts
├── actions/             # Server actions
│   └── user-actions.ts
└── types/
    └── index.ts
```

### Security & RLS (from Architecture)

**RBAC Matrix:**
| Role | Users Table |
|------|-------------|
| Admin | CRUD - Full access |
| Gia đình chia sẻ | SELECT own, UPDATE own |
| Người chia sẻ | SELECT own |
| Kíp chăm sóc | SELECT own |

**Important:** Users can only be created by Admin. Default password should be set to a temporary value that user must change on first login (FR11).

### References

- [Source: architecture.md - Tech Stack Final]
- [Source: architecture.md - Step 5c: RLS Policies]
- [Source: epics.md - Epic 1, Story 1.1]
- [Source: prd.md - FR1, FR2, FR3, FR6]

---

## Dev Agent Record

### Agent Model Used

minimax-m2.5-free

### Debug Log References

### Completion Notes List

- ✅ Initialized Next.js 14 project with Tailwind CSS and TypeScript
- ✅ Installed @supabase/supabase-js client
- ✅ Created Supabase client with TypeScript types (lib/supabase.ts)
- ✅ Created POST /api/users API endpoint with role validation
- ✅ Created UserCreateForm component with success/error feedback
- ✅ Created dashboard users page at /users
- ✅ Added .env.local template with Supabase env vars
- ✅ Build passed successfully

### File List

- `src/lib/supabase.ts` - NEW - Supabase client + types
- `src/app/api/users/route.ts` - NEW - User creation API
- `src/components/forms/UserCreateForm.tsx` - NEW - User form component
- `src/app/(dashboard)/users/page.tsx` - NEW - Users management page
- `.env.local` - NEW - Environment template