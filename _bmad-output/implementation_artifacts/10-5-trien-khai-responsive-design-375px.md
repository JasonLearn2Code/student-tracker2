# Story 10.5: Triển khai Responsive Design (375px+)

Status: ready-for-dev

## Story

Là một Developer,
Tôi muốn triển khai responsive design cho mobile,
Để app hoạt động trên thiết bị từ 375px trở lên.

## Acceptance Criteria

1. **[Given]** NFR yêu cầu responsive từ 375px (FR153 từ epics.md)
   **[When]** Developer triển khai responsive breakpoints
   **[Then]** App hoạt động trên thiết bị từ 375px chiều rộng màn hình

2. **[Given]** Mobile-first approach yêu cầu trong UX spec
   **[When]** Developer sử dụng Tailwind responsive classes (sm:, md:, lg:)
   **[Then]** UI scale từ mobile lên desktop một cách mượt mà

3. **[Given]** Touch targets phải ≥44px theo WCAG 2.1 AA
   **[When]** Developer kiểm tra tất cả interactive elements
   **[Then]** Tất cả buttons, inputs có touch target đủ lớn trên mobile

4. **[Given]** Responsive breakpoints: sm (<640px), md (640-1024px), lg (>1024px)
   **[When]** Developer triển khai layout theo từng breakpoint
   **[Then]** Layout hiển thị tốt trên cả mobile, tablet, desktop

5. **[Given]** Navigation phải responsive (top nav cho desktop, bottom nav cho mobile)
   **[When]** Developer triển khai responsive navigation
   **[Then]** User có trải nghiệm tốt trên mọi thiết bị

6. **[Given]** Data tables phải responsive (single column hoặc scroll trên mobile)
   **[When]** Developer triển khai table responsive
   **[Then]** Table hiển thị đúng trên mọi kích thước màn hình

## Tasks / Subtasks

- [ ] Task 1: Configure/verify Tailwind responsive breakpoints
  - [ ] Task 1.1: Verify default Tailwind breakpoints (sm: 640px, md: 768px, lg: 1024px)
  - [ ] Task 1.2: Add custom breakpoint for 375px minimum support
- [ ] Task 2: Apply mobile-first responsive classes to all components
  - [ ] Task 2.1: Update Button component with mobile-responsive sizing
  - [ ] Task 2.2: Update Input component for mobile
  - [ ] Task 2.3: Update Card component for mobile layout
  - [ ] Task 2.4: Update Modal for mobile viewport
- [ ] Task 3: Implement responsive navigation
  - [ ] Task 3.1: Create responsive header/top navigation
  - [ ] Task 3.2: Add mobile-friendly touch targets (≥44px)
- [ ] Task 4: Make data display components responsive
  - [ ] Task 4.1: Update Table component with horizontal scroll for mobile
  - [ ] Task 4.2: Update data lists to single column on mobile
- [ ] Task 5: Verify all pages are responsive
  - [ ] Task 5.1: Test login page at 375px
  - [ ] Task 5.2: Test dashboard at 375px
  - [ ] Task 5.3: Test forms at 375px
  - [ ] Task 5.4: Test tables at 375px
- [ ] Task 6: WCAG 2.1 AA Accessibility verification
  - [ ] Task 6.1: Verify contrast ratios ≥4.5:1 for text
  - [ ] Task 6.2: Verify touch targets ≥44px
  - [ ] Task 6.3: Verify keyboard navigation works
  - [ ] Task 6.4: Verify focus visible indicators

## Dev Notes

### Story Foundation

**Epic 10 Context:**
Epic 10 triển khai UX & Design System với design tokens, components, và responsive UI. Story 10.5 là phần responsive design hoàn chỉnh.

### Previous Epic 10 Stories

**Story 10.1: Triển khai Design System (Colors, Typography, Spacing)**
- Hoa Sen color palette đã được configure trong Tailwind
- Typography scale (Inter font) đã setup
- Spacing system dựa trên 4px base unit

**Story 10.2: Triển khai Reusable UI Components**
- Button, Input, Card, Modal, Table components đã tồn tại
- Badge, Avatar, Toast, Dropdown components đã có
- Components follow design tokens từ Story 10.1

**Story 10.3: Triển khai Confirmation Dialog (backlog)**
- Sẽ use Button và Modal từ Story 10.2

**Story 10.4: Tri���n khai StatusMessage & EmptyState (backlog)**
- Sẽ use components từ Story 10.2

### Technical Requirements

**Architecture:** `_bmad-output/planning_artifacts/architecture.md`

- **Tech Stack:** Next.js 14 (App Router) + Tailwind CSS v4 + TypeScript
- **Styling:** Tailwind CSS v4 với `@import "tailwindcss"` và `@theme` directive
- **Font:** Inter from Google Fonts (đã import trong layout.tsx)
- **Accessibility:** WCAG 2.1 AA compliant

**Responsive Requirements (from epics.md line 153):**
- Responsive trên thiết bị di động từ 375px trở lên
- Touch targets ≥44px
- Tỷ lệ tương phản màu sắc tuân thủ WCAG 2.1 AA

### Tailwind CSS v4 Responsive Setup

**Current globals.css:**
```css
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
}
```

**Breakpoint Strategy (from UX spec line 622-628):**

| Breakpoint | Width | Tailwind Class |
|-----------|-------|------------|
| sm | < 640px | Mobile layout (base) |
| md | 640-1024px | `md:` prefix |
| lg | > 1024px | `lg:` prefix |

**Implementation approach:**
- Tailwind v4 sử dụng default breakpoints
- Mobile-first: viết styles cho mobile trước, dùng `md:`, `lg:` để scale up
- Không cần custom config cho breakpoints (sử dụng Tailwind defaults)

### Current Project State

**Files cần update:**
- `src/app/globals.css` - Thêm custom theme variables cho breakpoints
- `src/components/ui/Button.tsx` - Thêm mobile-responsive classes
- `src/components/ui/Input.tsx` - Mobile responsive
- `src/components/ui/Card.tsx` - Mobile responsive
- `src/components/ui/Modal.tsx` - Mobile responsive
- `src/components/ui/Table.tsx` - Responsive table với horizontal scroll
- `src/components/Sidebar.tsx` - Responsive navigation
- `src/components/ClientLayout.tsx` - Responsive layout wrapper
- Các page components trong `src/app/(dashboard)/` và subdirectories

**Touch Target Requirements (from UX spec line 637):**
- Minimum touch target: 44x44px
- Áp dụng cho: buttons, inputs, links, menu items

### Testing Standards

- Verify responsive từ 375px width (Chrome DevTools)
- Test trên thật hoặc device emulator
- Verify touch targets ≥44px
- Verify contrast ratios ≥4.5:1 cho text
- Keyboard navigation test: tab through all interactive elements

### Project Structure

```
student-tracker/
├── src/
│   ├── app/
│   │   ├── globals.css         # UPDATE: Add responsive theme
│   │   ├── layout.tsx         # Already has font import
│   │   ├── (dashboard)/      # Dashboard pages - UPDATE responsive
│   │   ├── login/           # Login page - already responsive
│   │   ├── profile/         # Profile page - UPDATE responsive
│   │   └── ...
│   ├── components/
│   │   ├── ui/             # UPDATE: Mobile-responsive components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Table.tsx
│   │   │   └── ...
│   │   ├── Sidebar.tsx       # UPDATE: Mobile-responsive nav
│   │   └── ClientLayout.tsx # UPDATE: Mobile-responsive layout
├── package.json
└── globals.css             # Already uses Tailwind v4
```

### Architecture Compliance

- **DO NOT use Prisma** - Use Supabase Client Direct with TypeScript types
- **Use Tailwind CSS v4** - Already configured in globals.css with `@import "tailwindcss"`
- **Follow naming conventions**: files=kebab-case, components=PascalCase
- **Accessibility**: WCAG 2.1 AA (focus states, keyboard navigation, ARIA labels, touch targets ≥44px)

### Dependencies

- **Story 10.1:** Design System tokens (COMPLETED - Hoa Sen colors, typography)
- **Story 10.2:** Reusable UI Components (COMPLETED - Button, Input, Card, Modal, Table)
- **Story 10.3:** Confirmation Dialog (pending - depends on this story for mobile)
- **Story 10.4:** StatusMessage & EmptyState (pending - depends on this story for mobile)

### Key Learnings from Previous Epic 10 Stories

1. **Tailwind v4 sử dụng `@import "tailwindcss"` và `@theme inline`** - Không cần tailwind.config.ts
2. **Hoa Sen colors đã available** như custom color utilities
3. **Inter font đã import** trong layout.tsx
4. **Components follow design tokens** từ Story 10.1

### Mobile-First Implementation Pattern

```tsx
// Mobile-first: base styles for mobile, md:/lg: for larger screens
<div className="
  // Mobile (base - 375px+)
  w-full p-4
  // Tablet (640px+)
  md:w-auto md:p-6
  // Desktop (1024px+)
  lg:max-w-4xl
">
```

### Responsive Navigation Patterns

**Top Navigation (Desktop):**
- Horizontal menu
- Logo left, links center/right

**Mobile Navigation:**
- Hamburger menu hoặc Bottom navigation
- 4 items chính: Dashboard, Schedules, Students, Profile

### References

- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Responsive-Strategy` (lines 620-661)
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Breakpoint-Strategy` (lines 622-628)
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Accessibility-Strategy` (lines 632-650)
- Architecture: `_bmad-output/planning_artifacts/architecture.md` - Tech Stack section
- epics.md line 153: "Responsive trên thiết bị di động từ 375px trở lên"
- epics.md lines 969-980: Story 10.5 full requirements
- Previous Stories: `_bmad-output/implementation_artifacts/10-1-*.md`, `10-2-*.md`

### Web Research - Latest Technical Specifics

**Tailwind CSS v4 Responsive:**

Tailwind CSS v4 sử dụng default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Mobile-first approach: Viết base styles cho mobile, dùng `md:`, `lg:` prefixes cho larger screens.

For 375px minimum support:
- Default Tailwind breakpoints support 640px as smallest "sm" breakpoint
- For 375px, use base classes (no prefix) for mobile-first
- Test carefully at 375px to ensure content fits

**Testing at 375px:**
- Use Chrome DevTools: Cmd+Shift+M (Mac) or Ctrl+Shift+M (Windows)
- Or device emulator
- Or real device testing

---

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List