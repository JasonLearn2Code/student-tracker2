# Story 10.6: Triển khai Evaluation và Attendance Form UX

Status: ready- for- dev

## Story

As a Developer,
I want to implement Evaluation Form and Attendance Form following UX spec,
so that the application has consistent UX for attendance taking and student evaluation after sessions.

## Acceptance Criteria

1. **[Given]** UX spec defines Evaluation Form with scale 1-3 dropdown and comments input
   **[When]** Developer implements Evaluation Form component
   **[Then]** Form displays with scale options: "Cần trợ thêm", "Theo kịp bài", "Nhận được tốt" and optional comments field

2. **[Given]** UX spec defines Attendance Form with present/absent dropdown and absent reason input
   **[When]** Developer implements Attendance Form component
   **[Then]** Form displays with present/absent toggle and reason input (shown when absent selected)

3. **[Given]** Forms must be accessible and work on mobile (375px+)
   **[When]** Developer implements forms
   **[Then]** Touch- friendly targets (≥44px), keyboard navigation, WCAG 2.1 AA compliant

4. **[Given]** Forms should integrate with AttendanceToggle pattern from UX spec
   **[When]** Developer implements attendance form
   **[Then]** User can quickly toggle present/absent with visual feedback (green check / red X)

5. **[Given]** Forms must follow Hoa Sen Design System tokens from Story 10.1
   **[When]** Developer applies design tokens
   **[Then]** UI consistent with palette: Sen White (#FEF7F7), Soft Blue (#5B9BD5), Sage Green (#8FA998), Red (#EF4444)

6. **[Given]** Forms must submit data correctly to Supabase database
   **[When]** User fills and submits forms
   **[Then]** Data saved to attendance and assessments tables with proper validation

## Tasks / Subtasks

- [ ] Task 1: Implement EvaluationForm component
  - [ ] Task 1.1: Create EvaluationForm.tsx with scale dropdown (1-3)
  - [ ] Task 1.2: Add comments textarea field
  - [ ] Task 1.3: Implement form validation (Zod schema)
  - [ ] Task 1.4: Apply Hoa Sen design tokens
- [ ] Task 2: Implement AttendanceForm component
  - [ ] Task 2.1: Create AttendanceForm.tsx with present/absent toggle
  - [ ] Task 2.2: Add absent reason input (conditional display)
  - [ ] Task 2.3: Integrate AttendanceToggle visual feedback
  - [ ] Task 2.4: Implement form validation (Zod schema)
- [ ] Task 3: Implement reusable form patterns
  - [ ] Task 3.1: Create Select component for dropdowns
  - [ ] Task 3.2: Create Textarea component for comments
  - [ ] Task 3.3: Add form states (loading, error, success)
- [ ] Task 4: Integrate with Supabase
  - [ ] Task 4.1: Add Zod validation schemas
  - [ ] Task 4.2: Create server actions for form submission
  - [ ] Task 4.3: Test data persistence
- [ ] Task 5: Test forms on mobile
  - [ ] Task 5.1: Verify responsive layout (375px+)
  - [ ] Task 5.2: Test touch targets (≥44px)
  - [ ] Task 5.3: Verify keyboard navigation

## Dev Notes

### Design System Source

**UX Specification:** `_bmad- output/ planning_ artifacts/ ux- design- specification. md`

#### Evaluation Form Design (from UX Spec)

| Element | Specification | Design Token |
|---------|---------------|--------------|
| **Form Purpose** | Đánh giá học viên sau buổi học/chăm sóc | - |
| **Scale Dropdown** | 3 options: "Cần trợ thêm", "Theo kịp bài", "Nhận được tốt" | Primary blue #5B9BD5 |
| **Comments Field** | Optional textarea for additional feedback | Warm gray #6B6B6B |
| **Button** | Submit button (primary variant) | #5B9BD5 |

**UX Flow:**
1. User selects evaluation scale from dropdown
2. User optionally adds comments
3. User submits evaluation
4. Success feedback (Toast)

#### Attendance Form Design (from UX Spec)

| Element | Specification | Design Token |
|---------|---------------|--------------|
| **Form Purpose** | Điểm danh học viên sau buổi học | - |
| **Present/ Absent Toggle** | Quick toggle with visual feedback | Sage Green / Red |
| **Absent Reason** | Text input (shown when absent selected) | Warm gray #6B6B6B |
| **Visual Feedback** | Present = Green check (#8FA998), Absent = Red X (#EF4444) | - |

**UX Flow:**
1. User sees student list for session
2. User toggles present/absent for each student
3. If absent, user enters reason
4. Progress bar shows "8/10 đã điểm danh"
5. Success feedback (Toast)

#### AttendanceToggle Component States

| State | Color | Icon | Meaning |
|-------|-------|------|---------|
| Default | Gray (#6B6B6B) | None | Not yet marked |
| Present | Sage Green (#8FA998) | Checkmark | Attended |
| Absent | Red (#EF4444) | X mark | Absent with reason |
| Loading | - | Spinner | Saving |

### Technical Requirements

**Architecture:** `_bmad- output/ planning_ artifacts/ architecture. md`

- **Tech Stack:** Next. js 14 (App Router) + Tailwind CSS + TypeScript
- **Database:** Supabase PostgreSQL (NOT Prisma - use Supabase Client Direct)
- **Styling:** Tailwind CSS with Hoa Sen palette (from Story 10.1)
- **Font:** Inter from Google Fonts
- **Accessibility:** WCAG 2.1 AA compliant
- **Validation:** Zod schemas

### Implementation Details

1. **Component Location:** `src/ components/ forms/`
2. **File Naming:** PascalCase for components (EvaluationForm.tsx, AttendanceForm.tsx)
3. **File Structure:**
   ```
   src/ components/
   ├── forms/
   │   ├── EvaluationForm.tsx
   │   ├── AttendanceForm.tsx
   │   └── index. ts
   ├── ui/
   │   ├── Select. tsx (Dropdown)
   │   ├── Textarea. tsx
   │   └── ...
   ```

4. **Form API:** TypeScript interfaces for props and form state
5. **Server Actions:** Use Next. js server actions for form submission
6. **Validation:** Zod schemas in `src/ validations/`

### Database Integration

**Attendance Table Schema:**
```typescript
interface Attendance {
  id: string;
  session_id: string;
  student_id: string;
  status: 'present' | 'absent';
  absent_reason?: string;
  created_by: string;
  created_at: string;
}
```

**Assessments Table Schema:**
```typescript
interface Assessment {
  id: string;
  student_id: string;
  session_id: string;
  evaluator_id: string;
  scale: 1 | 2 | 3; // 1= Cần trợ thêm, 2= Theo kịp bài, 3= Nhận được tốt
  comments?: string;
  created_at: string;
}
```

### Form Validation (Zod)

```typescript
// Attendance validation
const attendanceSchema = z.object({
  student_id: z.string().uuid(),
  session_id: z.string().uuid(),
  status: z.enum(['present', 'absent']),
  absent_reason: z.string().optional(),
});

// Assessment validation
const assessmentSchema = z.object({
  student_id: z.string().uuid(),
  session_id: z.string().uuid(),
  scale: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  comments: z.string().optional(),
});
```

### Testing Standards

- Verify all form elements render correctly with proper styling
- Test form validation (required fields, invalid input)
- Ensure responsive behavior from 375px+
- Verify keyboard navigation and focus states
- Test touch targets (≥44px on mobile)
- Verify form submission to database
- Test accessibility with screen readers

### Previous Story Intelligence

**Story 10-1 Context:**
Story 10.1 completed the design system tokens (colors, typography, spacing) setup in Tailwind config. The Hoa Sen color palette and typography scale are now available as Tailwind utilities.

**Story 10-2 Context:**
Story 10.2 implemented reusable UI components (Button, Input, Card, Modal, Select, Badge, Avatar, Toast). These components should be reused in the forms.

**Key Learnings:**
- Design tokens are configured in Tailwind theme extension
- Colors use semantic names: lotus-white, lotus-pink, soft-blue, sage-green, warm-gray, soft-black
- Components follow Hoa Sen Design System

### Project Structure

```
student-tracker/
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   │   └── sessions/
│   │   │       └── [session_id]/
│   │   │           ├── attendance/
│   │   │           │   └── page. tsx
│   │   │           └── evaluation/
│   │   │               └── page. tsx
│   │   └── globals. css
│   ├── components/
│   │   ├── forms/              # THIS STORY - Create forms here
│   │   │   ├── EvaluationForm. tsx
│   │   │   ├── AttendanceForm. tsx
│   │   │   ├── AttendanceToggle. tsx
│   │   │   └── index. ts
│   │   ├── ui/                 # From Story 10.2
│   │   │   ├── Button. tsx
│   │   │   ├── Input. tsx
│   │   │   ├── Select. tsx
│   │   │   ├── Textarea. tsx
│   │   │   ├── Modal. tsx
│   │   │   └── Toast. tsx
│   │   └── features/
│   ├── validations/            # Zod schemas
│   │   ├── attendance. ts
│   │   └── assessment. ts
│   ├── actions/               # Server actions
│   │   ├── attendance. ts
│   │   └── assessment. ts
│   └── types/
│       └── database. ts       # DB row types
├── tailwind. config. ts        # From Story 10.1
└── package. json
```

### Architecture Compliance

- **DO NOT use Prisma** - Use Supabase Client Direct with TypeScript types (see architecture. md step 1)
- **Use Tailwind CSS** - Already configured with Hoa Sen palette from Story 10.1
- **Reuse UI components** from Story 10.2 (Button, Input, Select, Textarea, Toast)
- **Follow naming conventions** from architecture. md: files= kebab- case, components= PascalCase
- **Accessibility** - WCAG 2.1 AA compliant (focus states, keyboard navigation, ARIA labels)

### Dependencies

- **Story 10.1:** Design System tokens (colors, typography)
- **Story 10.2:** Reusable UI components (Button, Input, Select, Textarea, Toast)
- **Story 7:** Attendance & Assessment features use these forms

### References

- UX Design: `_bmad- output/ planning_ artifacts/ ux- design- specification. md#EvaluationForm`
- UX Design: `_bmad- output/ planning_ artifacts/ ux- design- specification. md#AttendanceToggle`
- UX Design: `_bmad- output/ planning_ artifacts/ ux- design- specification. md#Button- Hierarchy`
- UX Design: `_bmad- output/ planning_ artifacts/ ux- design- specification. md#Form- Patterns`
- Architecture: `_bmad- output/ planning_ artifacts/ architecture. md#Tech- Stack- Final`
- Architecture: `_bmad- output/ planning_ artifacts/ architecture. md#Implementation- Patterns-- Consistency- Rules`
- Previous Story: `_bmad- output/ implementation_ artifacts/ 10-1-triên-khai-design-system-colors-typography-spacing. md`
- Previous Story: `_bmad- output/ implementation_ artifacts/ 10-2-triển-khai-reusable-ui-components. md`

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List