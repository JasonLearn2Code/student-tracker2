# Story 10.2: Triển khai Reusable UI Components

Status: ready-for-dev

## Story

As a Developer,
I want to implement reusable UI components (Button, Input, Card, Modal, Table, Dropdown, Badge, Avatar, Toast) following the Hoa Sen Design System,
so that the application has consistent, reusable UI building blocks across the entire app.

## Acceptance Criteria

1. **[Given]** Button component requirements defined in UX spec
   **[When]** Developer implements Button component with variants (primary, secondary, ghost, danger)
   **[Then]** Button component available with all states (default, hover, active, disabled)

2. **[Given]** Input component requirements defined in UX spec
   **[When]** Developer implements Input component (text, textarea, search)
   **[Then]** Input component available with all states (default, focus, error, disabled)

3. **[Given]** Card component requirements defined in UX spec
   **[When]** Developer implements Card component as base container
   **[Then]** Card component available with consistent padding and styling

4. **[Given]** Modal component requirements defined in UX spec
   **[When]** Developer implements Modal component for dialogs and overlays
   **[Then]** Modal component available with proper accessibility (focus trap, escape key)

5. **[Given]** Table component requirements defined in UX spec
   **[When]** Developer implements Table component for data display
   **[Then]** Table component available with consistent styling

6. **[Given]** Additional UI components (Dropdown, Badge, Avatar, Toast) defined in UX spec
   **[When]** Developer implements these components
   **[Then]** All components available following Hoa Sen Design System

7. **[Given]** All components must follow design tokens from Story 10.1
   **[When]** Developer applies colors, typography, spacing from design system
   **[Then]** UI is consistent with Hoa Sen palette (Sen White #FEF7F7, Sen Pink #E8B4B8, Soft Blue #5B9BD5, Sage Green #8FA998, Soft Gold #D4C4A8, Warm Gray #6B6B6B, Soft Black #2D3748)

## Tasks / Subtasks

- [ ] Task 1: Implement Button component
  - [ ] Task 1.1: Create Button.tsx with variants (primary, secondary, ghost, danger)
  - [ ] Task 1.2: Add states (hover, active, disabled)
  - [ ] Task 1.3: Ensure accessibility (focus states)
- [ ] Task 2: Implement Input component
  - [ ] Task 2.1: Create Input.tsx base component
  - [ ] Task 2.2: Add Textarea variant
  - [ ] Task 2.3: Add Search variant with icon
- [ ] Task 3: Implement Card component
  - [ ] Task 3.1: Create Card.tsx base container
  - [ ] Task 3.2: Apply consistent padding (16px/24px)
- [ ] Task 4: Implement Modal component
  - [ ] Task 4.1: Create Modal.tsx with overlay
  - [ ] Task 4.2: Add focus trap and escape key handling
  - [ ] Task 4.3: Ensure accessibility (aria attributes)
- [ ] Task 5: Implement Table component
  - [ ] Task 5.1: Create Table.tsx with headers and rows
  - [ ] Task 5.2: Add responsive styling
- [ ] Task 6: Implement additional components
  - [ ] Task 6.1: Dropdown component
  - [ ] Task 6.2: Badge component
  - [ ] Task 6.3: Avatar component
  - [ ] Task 6.4: Toast component for notifications
- [ ] Task 7: Test all components
  - [ ] Task 7.1: Verify design token usage
  - [ ] Task 7.2: Test responsive behavior (375px+)
  - [ ] Task 7.3: Verify WCAG 2.1 AA compliance

## Dev Notes

### Design System Source

**UX Specification:** `_bmad-output/planning_artifacts/ux-design-specification.md`

#### Component Requirements from UX Spec

| Component | Variants | States | Design Tokens |
|-----------|---------|--------|---------------|
| **Button** | primary, secondary, ghost, danger | default, hover, active, disabled | primary=#5B9BD5, secondary=#E8B4B8, danger=#EF4444 |
| **Input** | text, textarea, search | default, focus, error, disabled | border=#D1D5DB, focus=#5B9BD5 |
| **Card** | default | - | bg=#FEF7F7, padding=16px/24px |
| **Modal** | default | open, closed | overlay with focus trap |
| **Table** | default | - | consistent with card styling |
| **Dropdown** | default | open, closed | - |
| **Badge** | success, error, warning, info | - | #8FA998, #EF4444, #F59E0B, #5B9BD5 |
| **Avatar** | default | - | 40px default size |
| **Toast** | success, error, warning, info | auto-dismiss | 3s/5s duration |

#### Button Hierarchy

| Button Type | Color | Hex | Usage |
|-------------|-------|-----|-------|
| Primary | Soft Blue | #5B9BD5 | Submit, Save, Confirm |
| Secondary | Sen Pink | #E8B4B8 | Cancel, Back |
| Ghost | Transparent | - | Delete, Edit |
| Danger | Red | #EF4444 | Xóa, Hủy (với confirmation) |

#### Input States

| State | Border Color | Additional |
|-------|-------------|------------|
| Default | #D1D5DB | - |
| Focus | #5B9BD5 | + shadow |
| Error | #EF4444 | + error message |
| Disabled | #F3F4F6 | 50% opacity |

#### Feedback Colors (for Toast/Badge)

| Feedback Type | Color | Hex |
|---------------|-------|-----|
| Success | Sage Green | #8FA998 |
| Error | Red | #EF4444 |
| Warning | Amber | #F59E0B |
| Info | Soft Blue | #5B9BD5 |

### Technical Requirements

**Architecture:** `_bmad-output/planning_artifacts/architecture.md`

- **Tech Stack:** Next.js 14 (App Router) + Tailwind CSS + TypeScript
- **Database:** Supabase PostgreSQL (NOT Prisma - use Supabase Client Direct)
- **Styling:** Tailwind CSS with custom config for Hoa Sen palette
- **Font:** Inter from Google Fonts
- **Accessibility:** WCAG 2.1 AA compliant

### Implementation Details

1. **Component Location:** `src/components/ui/`
2. **Naming Convention:** PascalCase for components (Button.tsx, Input.tsx)
3. **File Structure:**
   ```
   src/components/ui/
   ├── Button.tsx
   ├── Input.tsx
   ├── Card.tsx
   ├── Modal.tsx
   ├── Table.tsx
   ├── Dropdown.tsx
   ├── Badge.tsx
   ├── Avatar.tsx
   ├── Toast.tsx
   └── index.ts        # Export all components
   ```
4. **Styling Approach:** Use Tailwind CSS with design tokens from Story 10.1
5. **Component API:** Use TypeScript interfaces for props

### Testing Standards

- Verify all components render correctly with proper styling
- Test all component states (default, hover, active, disabled)
- Ensure responsive behavior from 375px+
- Verify keyboard navigation and focus states
- Test accessibility with screen readers

### Previous Story Intelligence

**Story 10-1 Context:**
Story 10.1 completed the design system tokens (colors, typography, spacing) setup in Tailwind config. The Hoa Sen color palette and typography scale are now available as Tailwind utilities.

**Files Created in Story 10.1:**
- Tailwind config with custom colors and typography

**Key Learnings:**
- Design tokens are configured in Tailwind theme extension
- Colors use semantic names: lotus-white, lotus-pink, soft-blue, sage-gold, warm-gray, soft-black
- Typography uses Inter font with H1=28px/700, H2=24px/600, H3=20px/600

### Project Structure

```
student-tracker/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Font import from Story 10.1
│   │   └── globals.css
│   ├── components/
│   │   └── ui/               # THIS STORY - Create components here
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Card.tsx
│   │       ├── Modal.tsx
│   │       ├── Table.tsx
│   │       ├── Dropdown.tsx
│   │       ├── Badge.tsx
│   │       ├── Avatar.tsx
│   │       ├── Toast.tsx
│   │       └── index.ts
│   ├── lib/
│   │   └── supabase/
│   └── types/
├── tailwind.config.ts       # From Story 10.1
└── package.json
```

### Architecture Compliance

- **DO NOT use Prisma** - Use Supabase Client Direct with TypeScript types (see architecture.md step 1)
- **Use Tailwind CSS** - Already configured with Hoa Sen palette from Story 10.1
- **Follow naming conventions** from architecture.md: files=kebab-case, components=PascalCase
- **Accessibility** - WCAG 2.1 AA compliant (focus states, keyboard navigation, ARIA labels)

### Dependencies

- **Story 10.1:** Must be completed first (Design System tokens)
- **Story 10.3:** Uses ConfirmActions which builds on Button and Modal components
- **Story 10.4:** Uses StatusMessage component (Toast)

### References

- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Component-Strategy`
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Button-Hierarchy`
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Feedback-Patterns`
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Form-Patterns`
- Architecture: `_bmad-output/planning_artifacts/architecture.md#Implementation-Patterns--Consistency-Rules`
- Previous Story: `_bmad-output/implementation_artifacts/10-1-trien-khai-design-system-colors-typography-spacing.md`

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List