# Story 10.4: Triển khai StatusMessage và EmptyState Components

Status: ready-for-dev

## Story

As a Developer,
I want to implement StatusMessage and EmptyState components following the Hoa Sen Design System,
so that the application has consistent, unified feedback for loading, success, error, and empty data states.

## Acceptance Criteria

1. **[Given]** UX spec defines feedback patterns (success, error, warning, info)
   **[When]** Developer implements StatusMessage component
   **[Then]** All feedback types are available with consistent styling (colors, icons, durations)

2. **[Given]** UX spec requires empty state handling
   **[When]** Developer implements EmptyState component
   **[Then]** Empty state displays with icon, message, and optional CTA button

3. **[Given]** Toast component already defined in Story 10.2
   **[When]** Developer builds StatusMessage on top of Toast
   **[Then]** StatusMessage reuses Toast patterns for auto-dismiss behavior

4. **[Given]** Feedback colors defined: Success=#8FA998, Error=#EF4444, Warning=#F59E0B, Info=#5B9BD5
   **[When]** Developer applies Hoa Sen palette to StatusMessage
   **[Then]** All feedback states match design system

5. **[Given]** UX spec requires empty state patterns for: no data, no results, error loading
   **[When]** Developer implements EmptyState component
   **[Then]** Three variants available with appropriate icons and messages

## Tasks / Subtasks

- [ ] Task 1: Implement StatusMessage component
  - [ ] Task 1.1: Create StatusMessage.tsx with types (success, error, warning, info)
  - [ ] Task 1.2: Add auto-dismiss timing (3s/5s based on type)
  - [ ] Task 1.3: Add close button and manual dismiss
  - [ ] Task 1.4: Ensure WCAG 2.1 AA accessibility (focus, aria-live)
- [ ] Task 2: Implement EmptyState component
  - [ ] Task 2.1: Create EmptyState.tsx base component
  - [ ] Task 2.2: Add variant prop (no-data, no-results, error-loading)
  - [ ] Task 2.3: Add optional CTA button slot
  - [ ] Task 2.4: Add responsive styling (icon size scales with viewport)
- [ ] Task 3: Update UI components index
  - [ ] Task 3.1: Export StatusMessage and EmptyState from index.ts
- [ ] Task 4: Test components
  - [ ] Task 4.1: Verify all feedback types render correctly
  - [ ] Task 4.2: Test auto-dismiss timing
  - [ ] Task 4.3: Verify responsive behavior from 375px+
  - [ ] Task 4.4: Test keyboard navigation and screen reader

## Dev Notes

### Design System Source

**UX Specification:** `_bmad-output/planning_artifacts/ux-design-pecification.md`

#### Feedback Patterns from UX Spec

| Feedback Type | Icon | Color | Hex | Toast Duration |
|-------------|------|-------|-----|-------------|
| **Success** | Checkmark | Sage Green | #8FA998 | 3s |
| **Error** | X mark | Red | #EF4444 | 5s |
| **Warning** | Warning | Amber | #F59E0B | 5s |
| **Info** | Info | Soft Blue | #5B9BD5 | 3s |

#### Empty State Patterns from UX Spec

| Variant | When to Show | Icon | Message |
|---------|--------------|------|---------|
| **no-data** | List/table has no records | Folder/Database | "Chưa có dữ liệu" |
| **no-results** | Search/filter returns nothing | Search | "Không tìm thấy kết quả" |
| **error-loading** | Failed to load data | Alert circle | "Không thể tải dữ liệu" + Retry |

#### Toast Implementation Notes

From Story 10.2, Toast component is available at `src/components/ui/Toast.tsx`. StatusMessage should wrap/use Toast for the notification layer:

- Position: Top-right (desktop), Top-center (mobile)
- Behavior: Auto-dismiss with timer, close button
- Accessibility: `role="alert"` and `aria-live="polite"` for screen readers

### Technical Requirements

**Architecture:** `_bmad-output/planing_artifacts/architecture.pecification.md`

- **Tech Stack:** Next. js 14 (App Router) + Tailwind CSS + TypeScript
- **Database:** Supabase PostgreSQL (NOT Prisma - use Supabase Client Direct)
- **Styling:** Tailwind CSS with design tokens from Story 10.1
- **Font:** Inter from Google Fonts
- **Accessibility:** WCAG 2.1 AA compliant

### Implementation Details

1. **Component Location:** `src/components/ui/`
2. **Naming Convention:** PascalCase for components
3. **File Structure:**
   ```
   src/components/ui/
   ├── StatusMessage.tsx      # NEW - feedback notifications
   ├── EmptyState.tsx       # NEW - empty data states
   ├── Toast.tsx            # From Story 10.2
   └── index.ts            # Update exports
   ```
4. **StatusMessage API:**
   ```typescript
   interface StatusMessageProps {
     type: 'success' | 'error' | 'warning' | 'info';
     message: string;
     duration?: number; // override default timing
     onClose?: () => void;
   }
   ```
5. **EmptyState API:**
   ```typescript
   interface EmptyStateProps {
     variant: 'no-data' | 'no-results' | 'error-loading';
     title?: string;        // override default title
     description?: string; // optional extra text
     action?: ReactNode;    // optional CTA button
   }
   ```

### Testing Standards

- Verify all feedback types render with correct colors and icons
- Test auto-dismiss timing (3s for success/info, 5s for error/warning)
- Test manual close button functionality
- Verify keyboard navigation and focus states
- Test accessibility with screen readers
- Verify responsive behavior from 375px+ width

### Previous Story Intelligence

**Story 10-2 Learnings:**

- Toast component created with auto-dismiss behavior (3s/5s duration)
- Toast variants: success, error, warning, info
- Feedback colors match Hoa Sen palette exactly
- Toast positioned top-right (desktop), top-center (mobile)

**Key Learnings from Story 10-2:**

- Components follow Hoa Sen palette consistently
- All components use Tailwind utilities with design tokens from Story 10.1
- Accessibility (focus states, keyboard nav) is implemented from the start
- Components are exported from `index.ts` for easy import

### Project Structure

```
student-tracker/
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── Button.tsx         # From Story 10.2
│   │       ├── Input.tsx          # From Story 10.2
│   │       ├── Card.tsx          # From Story 10.2
│   │       ├── Modal.tsx         # From Story 10.2
│   │       ├── Table.tsx         # From Story 10.2
│   │       ├── Dropdown.tsx       # From Story 10.2
│   │       ├── Badge.tsx         # From Story 10.2
│   │       ��── Avatar.tsx        # From Story 10.2
│   │       ├── Toast.tsx        # From Story 10.2
│   │       ├── StatusMessage.tsx # THIS STORY
│   │       ├── EmptyState.tsx    # THIS STORY
│   │       └── index.ts         # Update exports
│   ├── app/
│   │   ├── layout.tsx
│   │   └── globals.css
│   └── lib/
│       └── supabase/
├── tailwind.config.ts
└── package.json
```

### Architecture Compliance

- **DO NOT use Prisma** - Use Supabase Client Direct with TypeScript types
- **Use Tailwind CSS** - Already configured with Hoa Sen palette from Story 10.1
- **Follow naming conventions** from architecture. md: files=kebab-case, components=PascalCase
- **Accessibility** - WCAG 2.1 AA compliant (focus states, keyboard navigation, ARIA labels)

### Dependencies

- **Story 10.1:** Must be completed (Design System tokens)
- **Story 10.2:** Must be completed (Toast component + design tokens)
- **Story 10.3:** Uses StatusMessage for confirmation feedback
- **Story 10.5:** Uses EmptyState in responsive layouts

### References

- UX Design: `_bmad-output/planing_artifacts/ux-pecification.md#Feedback-Patterns`
- UX Design: `_bmad-output/planing_artifacts/ux-pecification.md#Empty-States--Loading`
- UX Design: `_bmad-output/planing_artifacts/ux-pecification.md#Form-Patterns`
- Architecture: `_bmad-output/planing_artifacts/architecture. md#Implementation-Patterns--Consistency-Rules`
- Previous Story 10-2: `_bmad-output/implementation_artifacts/10-2-triển-khai-reusable-ui-components.md`
- Previous Story 10-1: `_bmad-output/implementation_artifacts/10-1-triển-khai-design-system-colors-typography-spacing.md`

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List