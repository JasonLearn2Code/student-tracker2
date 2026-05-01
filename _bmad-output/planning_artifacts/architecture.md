---
stepsCompleted:
  - step-01-init
  - step-02-context
  - step-03-starter
inputDocuments:
  - prd.md
  - ux-design-specification.md
workflowType: architecture
project_name: student-tracker
user_name: JASON
date: 2026-04-30
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

---

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**

| Nhóm | Mô tả | Architectural implication |
|------|-------|---------------------------|
| **Account & Auth** | CRUD users, roles | Authentication system, RBAC |
| **Gia đình chia sẻ** | CRUD family, members | Data relationships |
| **Chương trình học** | CRUD programs, topics, groups | Data hierarchy |
| **Học viên** | CRUD, import/export Excel | File processing |
| **Lịch học** | CRUD, attendance | Scheduling + real-time |
| **Đánh giá** | Create, edit, view | Data history |
| **Báo cáo** | Reports, export | Data aggregation |

**Non-Functional Requirements:**

| NFR | Yêu cầu | Implication |
|-----|---------|-------------|
| **Performance** | Page load < 2s (4G) | Optimized queries, caching |
| **Real-time** | Sync < 5s | WebSocket/Server-sent events |
| **Scalability** | 100 users → 5000 later | Modular architecture |
| **Security** | bcrypt 12 rounds, 30min timeout | Auth middleware |
| **Accessibility** | WCAG 2.1 AA, 375px+ | Responsive design |
| **Integration** | Excel import < 5s (1000 rows) | Background processing |

### Scale & Complexity

- **Primary domain:** Web (full-stack)
- **Complexity level:** Medium
- **Estimated architectural components:** 10-15 (modules/services)

### Technical Constraints & Dependencies

- **Timeline:** 1 ngày (rất ngắn)
- **Team size:** 1 developer
- **Platform:** Web app (responsive)
- **Deployment:** Cloud-hosted

### Cross-Cutting Concerns Identified

1. **Authentication & Authorization** - RBAC với 4 roles (Admin, Gia đình chia sẻ, Người chia sẻ, Kíp chăm sóc)
2. **Data consistency** - Real-time sync giữa các users
3. **File processing** - Excel import/export
4. **Reporting** - Data aggregation từ nhiều nguồn
5. **UX requirements** - Mobile-first, responsive

---

## Starter Template Evaluation

### Primary Technology Domain

**Web Application (Full-stack)** - Dựa trên PRD requirements và UX specifications

### Starter Options Considered

| Starter | Phù hợp | Lý do |
|---------|---------|-------|
| **Next.js + Tailwind** | ✅ Rất phù hợp | Tailwind đã chọn trong UX, full-stack |
| T3 Stack | ✅ Tốt | TypeScript + tRPC + Tailwind |
| Next.js default | ✅ Được | Minimal setup |
| Vite + React | ❌ Không | Không SEO optimization |

### Selected Starter: Next.js + Tailwind

**Rationale for Selection:**

1. Tailwind CSS đã được chọn trong UX Design step
2. Full-stack với API routes - không cần separate backend cho MVP
3. Vercel deployment - nhanh và free tier tốt
4. Server Components - tối ưu performance theo NFR
5. TypeScript mặc định - better developer experience
6. Timeline 1 ngày - cần fast setup

**Tech Stack dự kiến:**
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- Prisma (ORM) + Supabase PostgreSQL
- Supabase Auth (Authentication)

**Initialization Command:**

```bash
npx create-next-app@latest student-tracker --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### Architectural Decisions Provided by Starter

**Language & Runtime:**
- TypeScript mặc định
- Next.js App Router

**Styling Solution:**
- Tailwind CSS với config từ UX Design
- Hoa Sen color palette

**Build Tooling:**
- Next.js built-in optimization
- Supabase deployment (hosting)

**Testing Framework:**
- Jest + React Testing Library (có thể thêm sau)

**Code Organization:**
- `src/app` cho routes
- `src/components` cho UI components
- `src/lib` cho utilities
- `src/actions` cho server actions

**Development Experience:**
- Hot reload
- TypeScript strict
- ESLint + Prettier

---

## Core Architectural Decisions

### Data Architecture

| Decision | Selected | Rationale |
|----------|----------|-----------|
| **Database** | Supabase PostgreSQL | Real-time, shared access, free tier 500MB |
| **ORM** | Supabase Client Direct | TypeScript types viết tay, native RLS/Realtime, setup 30 phút |
| **Data Validation** | Zod | TypeScript native |

> **⚠️ QUYẾT ĐỊNH: Không dùng Prisma** - Winston + Amelia recommend Supabase client trực tiếp với timeline 1 ngày, team 1 dev. Setup nhanh, native Supabase features (RLS, Realtime, Auth).

### Authentication & Security

| Decision | Selected | Rationale |
|----------|----------|-----------|
| **Auth** | Supabase Auth | Built-in, free unlimited users |
| **Password** | bcrypt (Supabase handles) | Security tích hợp |
| **RBAC** | Custom + Supabase | 4 roles (Admin, Gia đình chia sẻ, Người chia sẻ, Kíp chăm sóc) |

### API & Communication

| Decision | Selected | Rationale |
|----------|----------|-----------|
| **API Style** | REST (Next.js API routes) | Simple, familiar |
| **Real-time** | Supabase Realtime | Native subscription changes |
| **Excel Processing** | xlsx (JS library) | Free, client-side |

### Infrastructure & Deployment

| Decision | Selected | Rationale |
|----------|----------|-----------|
| **Hosting** | Supabase | Free tier: 1GB static + edge functions |
| **CI/CD** | Supabase CLI + GitHub Actions | Auto deploy |
| **Environment** | .env với Supabase URL | Native support |

### Tech Stack Final

```
┌─────────────────────────────────────────────────────┐
│                 student-tracker                    │
├─────────────────────────────────────────────────────┤
│  Frontend:                                          │
│    - Next.js 14 (App Router)                       │
│    - Tailwind CSS (Hoa Sen palette)                │
│    - TypeScript                                    │
│    - React Hook Form                               │
├─────────────────────────────────────────────────────┤
│  Backend:                                           │
│    - Next.js API Routes                            │
│    - Supabase Client Direct (type-safe)           │
├─────────────────────────────────────────────────────┤
│  Database & Services:                               │
│    - Supabase PostgreSQL (500MB free)              │
│    - Supabase Auth (unlimited users)               │
│    - Supabase Realtime (real-time sync)           │
│    - Supabase Storage (1GB free)                   │
├─────────────────────────────────────────────────────┤
│  Deployment:                                       │
│    - Supabase (hosting + database)                 │
│    - GitHub Actions (CI/CD)                        │
└─────────────────────────────────────────────────────┘
```

### Chi phí: Miễn phí tối đa với Supabase Free Tier ✓

---

## Implementation Patterns & Consistency Rules

### 1. Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| **Database tables** | snake_case, plural | `users`, `student_groups` |
| **Database columns** | snake_case | `full_name`, `created_at` |
| **API routes** | kebab-case, plural | `/api/students`, `/api/student-groups` |
| **Files** | kebab-case | `student-card.tsx`, `auth-utils.ts` |
| **Components** | PascalCase | `StudentCard.tsx`, `Button.tsx` |
| **Functions** | camelCase | `getStudent()`, `updateStudent()` |
| **Types/Interfaces** | PascalCase | `Student`, `UserRole` |
| **Constants** | UPPER_SNAKE_CASE | `MAX_FILE_SIZE` |

### 2. Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Protected pages
│   ├── api/               # API routes
│   └── layout.tsx
├── components/
│   ├── ui/                # Base components (Button, Input, Card)
│   ├── forms/             # Form components
│   └── features/          # Feature components (StudentCard)
├── lib/
│   ├── supabase.ts        # Supabase client
│   └── utils.ts           # Helper functions
├── actions/               # Server actions
├── types/                 # TypeScript types
└── hooks/                 # Custom hooks
```

### 3. API Response Format

**Success:**
```json
{
  "data": [...],
  "error": null
}
```

**Error:**
```json
{
  "data": null,
  "error": {
    "code": "NOT_FOUND",
    "message": "Student not found"
  }
}
```

### 4. Date/Time Format

- **API & Database:** ISO 8601: `2026-04-30T10:00:00Z`
- **UI Display:** Local format (dd/MM/yyyy cho tiếng Việt)

### 5. Error Codes

| Code | Meaning |
|------|---------|
| `VALIDATION_ERROR` | Invalid input |
| `NOT_FOUND` | Resource not found |
| `UNAUTHORIZED` | Not logged in |
| `FORBIDDEN` | No permission |
| `DUPLICATE` | Already exists |
| `SERVER_ERROR` | Internal error |

### 6. Code Patterns

- **Server Components** by default cho data fetching
- **Client Components** chỉ khi cần interactivity (forms, buttons)
- **Server Actions** cho mutations
- **Zod** cho validation
- **try/catch** với structured error responses

---

## Step 6: Project Structure & Boundaries (Updated)

### Final Project Structure

```
student-tracker/
├── src/
│   ├── app/
│   │   ├── (auth)/                 # Auth pages
│   │   ├── (dashboard)/           # Protected pages
│   │   └── api/                   # API routes
│   ├── components/
│   │   ├── ui/                    # Design System (Button, Input, Modal...)
│   │   ├── features/              # Feature-specific (StudentCard, GradeTable)
│   │   ├── forms/                 # Forms (LoginForm, RegisterForm...)
│   │   └── layout/                # Layout (Sidebar, Header, Footer)
│   ├── context/                   # React Context (AuthProvider...)
│   ├── hooks/
│   │   ├── api/                   # useStudents, useGroups...
│   │   ├── auth/                  # useUser, useSession...
│   │   └── ui/                    # useModal, useToast...
│   ├── lib/
│   │   ├── supabase/              # Supabase client + types
│   │   ├── utils.ts
│   │   └── constants.ts
│   ├── services/                  # Business logic layer
│   ├── validations/               # Zod schemas
│   ├── actions/                   # Server actions
│   └── types/
│       ├── database.ts            # DB row types
│       ├── api.ts                 # API shapes
│       └── models.ts              # Domain models
├── supabase/
│   └── migrations/                # SQL migrations
├── middleware.ts                   # Auth protection
├── prisma/
│   └── schema.prisma              # (Optional - if using Prisma)
└── package.json
```

### Mapping Requirements

| Feature | Component |
|---------|-----------|
| Student Management | `src/app/(dashboard)/students/` |
| Group Management | `src/app/(dashboard)/groups/` |
| Authentication | `src/app/(auth)/` + Supabase Auth |
| Dashboard | `src/app/(dashboard)/page.tsx` |
| Settings | `src/app/(dashboard)/settings/` |

### Improvements from Party Mode Review (Winston + Sally + Amelia)

- ✅ Tách `components/` theo layer (ui/features/forms/layout)
- ✅ Thêm `services/` cho business logic
- ✅ Thêm `validations/` cho Zod schemas
- ✅ Tách `types/` rõ ràng (database/api/models)
- ✅ Thêm `context/` và `middleware.ts` cho auth

---

## Step 5b: RBAC Permission Matrix (from Mary)

### 4 Roles Definition

| Role | Vietnamese | Description |
|------|------------|-------------|
| **Admin** | Quản trị viên | Full system access - setup, import, audit |
| **Gia đình chia sẻ** | Gia đình | Parent/guardian - write + invite others |
| **Người chia sẻ** | Người chia sẻ | Extended family - read only, no invite |
| **Kíp chăm sóc** | Kíp chăm sóc | Care team (teachers/nurses) - read + edit own data |

### Detailed Permission Matrix

| Chức năng | Admin | Gia đình chia sẻ | Người chia sẻ | Kíp chăm sóc |
|-----------|-------|-----------------|---------------|--------------|
| **Quản lý tài khoản** | Full (CRUD) | Xem profile, đổi password | Xem profile, đổi password | Xem profile, đổi password |
| **Quản lý Gia đình chia sẻ** | Full | CRUD (của family mình) | Read only | Read only |
| **Quản lý học viên** | Full | CRUD | Read only | Read own data |
| **Quản lý chương trình học** | Full | CRUD | Read only | - |
| **Quản lý nhóm học** | Full | CRUD | Read only | - |
| **Quản lý lịch học** | Full | CRUD | Read | - |
| **Quản lý lịch chăm sóc** | Full | Read | - | CRUD (của mình) |
| **Điểm danh** | Full | Write (buổi học) | - | Write (buổi chăm sóc) |
| **Đánh giá** | Full | Write (tổng quan) | Write (học viên) | Write (học viên) |
| **Báo cáo** | Full | Full | Read | Read |
| **Import/Export** | Full | Export | - | - |
| **Invite user** | Full | Invite | - | - |

### Role-to-Journey Mapping

| Role | Key Journeys | Key FRs |
|------|--------------|---------|
| **Admin** | J1, J9, J12-14, J24-26 | FR1-3, FR27-29, FR67-69 |
| **Gia đình chia sẻ** | J1, J6-8, J10, J13-14, J19, J24-26 | FR1, FR17-23, FR25-30, FR33-36, FR50-51, FR61-66 |
| **Người chia sẻ** | J11, J13, J17, J19-21 | FR38, FR44-46, FR52-57 |
| **Kíp chăm sóc** | J15-16, J18, J22-23 | FR39-43, FR47-49, FR58-60 |

### Business Rules

| Rule | Description |
|------|-------------|
| **Data Isolation** | Mỗi Gia đình chỉ xem được dữ liệu của family mình |
| **Kíp chăm sóc scope** | Chỉ xem/đánh giá học viên được gán cho mình |
| **Người chia sẻ scope** | Chỉ xem/đánh giá học viên trong nhóm được gán |
| **Invite permission** | Chỉ Admin + Gia đình chia sẻ được mời user mới |
| **Real-time sync** | Mọi thay đổi đồng bộ trong 5s (NFR) |

---

## Step 5c: RLS Policies (from Winston)

### Overview

RLS (Row Level Security) là cơ chế bảo mật của Supabase cho phép lọc dữ liệu ở cấp độ bản ghi. Mỗi role chỉ thấy dữ liệu được phép truy cập.

### Principles

| Principle | Description |
|-----------|-------------|
| **Data Isolation** | Mỗi family chỉ thấy dữ liệu family mình |
| **Role-based Access** | Admin > Gia đình chia sẻ > Người chia sẻ > Kíp chăm sóc |
| **Ownership Check** | Dùng `auth.jwt()` để verify ownership |
| **Soft Delete** | Dùng `deleted_at` thay vì hard delete |

---

### 1. Students Table (Học viên)

| Role | SELECT | INSERT | UPDATE | DELETE | Journey | FR |
|------|--------|--------|--------|--------|---------|-----|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | J1, J9 | FR1-3 |
| **Gia đình chia sẻ** | ✅ Family | ✅ | ✅ | ✅ (NEW) | J7-8, J10-11, J17 | FR22-23, FR25, FR30-31, FR44-46 |
| **Người chia sẻ** | ✅ Assigned groups | ❌ | ❌ | ❌ | J17, J20-21 | FR44-46, FR52-54 |
| **Kíp chăm sóc** | ✅ Assigned | ❌ | ❌ | ❌ | J18, J22-23 | FR47-49, FR58-60 |

**SQL Example:**
```sql
-- Gia đình chia sẻ - full access to own students
CREATE POLICY "gia_dinh_students" ON students
FOR ALL USING (
  auth.jwt() ->> 'role' = 'gia_dinh_chia_se'
  AND family_id = auth.jwt() ->> 'family_id'
);

-- Người chia sẻ - read students in assigned groups
CREATE POLICY "nguoi_chia_se_students" ON students
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM student_groups sg
    JOIN group_assignments ga ON ga.group_id = sg.id
    WHERE ga.user_id = auth.uid()
    AND sg.id = students.group_id
  )
);

-- Kíp chăm sóc - read assigned students
CREATE POLICY "kip_cham_soc_students" ON students
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM student_care_team sct
    WHERE sct.user_id = auth.uid()
    AND sct.student_id = students.id
    AND sct.role IN ('care_team', 'problem_solving')
  )
);
```

---

### 2. Student_Groups Table (Nhóm học)

| Role | SELECT | INSERT | UPDATE | DELETE | Journey | FR |
|------|--------|--------|--------|--------|---------|-----|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | J1, J9 | FR1-3 |
| **Gia đình chia sẻ** | ✅ Family | ✅ | ✅ | ✅ | J6, J11 | FR17-21, FR31 |
| **Người chia sẻ** | ✅ Assigned | ❌ | ❌ | ❌ | J17 | FR44-45 |
| **Kíp chăm sóc** | ❌ | ❌ | ❌ | ❌ | - | - |

---

### 3. Schedules Table (Lịch học)

| Role | SELECT | INSERT | UPDATE | DELETE | Journey | FR |
|------|--------|--------|--------|--------|---------|-----|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | J1 | FR1-3 |
| **Gia đình chia sẻ** | ✅ Family | ✅ (J13) | ✅ (J14) | ✅ (J14) | J13-14 | FR33-38 |
| **Người chia sẻ** | ✅ Assigned | ❌ | ❌ | ❌ | J17 | FR44-45 |
| **Kíp chăm sóc** | ❌ | ❌ | ❌ | ❌ | - | - |

---

### 4. Care_Schedules Table (Lịch chăm sóc)

| Role | SELECT | INSERT | UPDATE | DELETE | Journey | FR |
|------|--------|--------|--------|--------|---------|-----|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | J1 | FR1-3 |
| **Gia đình chia sẻ** | ✅ Family read | ❌ | ❌ | ❌ | J15-16 | FR39-40 |
| **Người chia sẻ** | ❌ | ❌ | ❌ | ❌ | - | - |
| **Kíp chăm sóc** | ✅ Own | ✅ (J15) | ✅ (J16) | ✅ (J16) | J15-16 | FR39-43 |

---

### 5. Attendance Table (Điểm danh)

| Role | SELECT | INSERT | UPDATE | DELETE | Journey | FR |
|------|--------|--------|--------|--------|---------|-----|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | - | FR55 |
| **Gia đình chia sẻ** | ✅ Family | ✅ (J19) | ✅ (J19) | ❌ | J19 | FR50-51, FR56 |
| **Người chia sẻ** | ✅ Assigned | ✅ (J20) | ✅ (J21) | ✅ (J21) | J20-21 | FR52-54, FR57 |
| **Kíp chăm sóc** | ✅ Own | ✅ (J22) | ✅ (J23) | ✅ (J23) | J22-23 | FR58-60 |

---

### 6. Assessments Table (Đánh giá)

| Role | SELECT | INSERT | UPDATE | DELETE | Journey | FR |
|------|--------|--------|--------|--------|---------|-----|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | - | FR67-68 |
| **Gia đình chia sẻ** | ✅ Family | ✅ (J19) | ❌ | ❌ | J19 | FR50, FR56 |
| **Người chia sẻ** | ✅ ALL for assigned students | ✅ (J20) | ✅ (J21) | ✅ (J21) | J20-21 | FR52-54 |
| **Kíp chăm sóc** | ✅ ALL for assigned students | ✅ (J22) | ✅ (J23) | ✅ (J23) | J22-23 | FR58-60 |

**Note:** Người chia sẻ và Kíp chăm sóc thấy TẤT CẢ assessments (của cả mình lẫn người khác) liên quan đến students được gán.

---

### 7. Family_Invitations Table (Lời mời tham gia)

#### Mục đích
Lưu trữ lời mời tham gia gia đình/chăm sóc:
- Email/SDT người được mời
- Vai trò được mời (Kíp chăm sóc / Người chia sẻ)
- Trạng thái (pending, accepted, expired)
- Liên kết đến family_id

#### Phân quyền

| Role | SELECT | INSERT | UPDATE | DELETE | Lý do |
|------|--------|--------|--------|--------|-------|
| **Admin** | ✅ All | ✅ | ✅ | ✅ | Quản lý hệ thống - J1, FR1, FR3 |
| **Gia đình chia sẻ** | ✅ Family | ✅ (Invite) | ❌ | ❌ | FR1 - Thành viên chính có quyền mời người mới |
| **Người chia sẻ** | ❌ | ❌ | ❌ | ❌ | FR3 - Chỉ xem thông tin được chia sẻ, không mời thêm |
| **Kíp chăm sóc** | ❌ | ❌ | ❌ | ❌ | Người được mời, không có quyền tự mời |

#### Tại sao thiết kế như vậy?
- **Journey 1**: Người dùng mời người tham gia → Cần bảng lưu trữ lời mời
- **FR1**: Chỉ gia đình chính mới có quyền mời — Đảm bảo kiểm soát
- **FR3**: Người chia sẻ không mời thêm — Bảo vệ privacy
- **Principle**: Least Privilege — Chỉ cho phép những gì cần thiết

---

## Step 7: Validation ✅ COMPLETED

### Validation Summary

| Gap | Status | Resolution |
|-----|--------|------------|
| Gap #1: Prisma Decision | ✅ Resolved | Supabase Client Direct - không dùng Prisma |
| Gap #2: RBAC Matrix | ✅ Resolved | 4 roles với detailed permissions + Journey/FR mapping |
| Gap #3: RLS Policies | ✅ Resolved | Supabase RLS policies + SQL examples |

### Party Mode Sessions Completed
- Step 6: Project Structure Review (Winston + Sally + Amelia)
- Step 7: Architecture Validation (Winston + Mary + Amelia)
- Gap #1: Prisma Decision (Winston + Amelia)
- Gap #2: RBAC Matrix Deep Dive (Mary + Winston)
- Gap #3: RLS Policies Design (Winston + Amelia)

---

## Step 8: Complete Architecture

---

_Phần tiếp theo đang được xây dựng..._