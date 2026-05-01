# Story 10.1: Triển khai Design System (Colors, Typography, Spacing)

Status: ready-for-dev

## Story

As a Developer,
I want to implement Design System tokens (Colors, Typography, Spacing) from UX spec into Tailwind config,
so that the application has consistent UI foundation following the Hoa Sen design language.

## Acceptance Criteria

1. **[Given]** UX spec contains Hoa Sen color palette, typography, and spacing tokens
   **[When]** Developer configures Tailwind CSS with custom tokens
   **[Then]** Design tokens are applied consistently across the app

2. **[Given]** Color palette defined in UX spec: Sen White (#FEF7F7), Sen Pink (#E8B4B8), Soft Blue (#5B9BD5), Sage Green (#8FA998), Soft Gold (#D4C4A8), Warm Gray (#6B6B6B), Soft Black (#2D3748)
   **[When]** Developer adds colors to Tailwind theme config
   **[Then]** Colors are available as utility classes (e.g., bg-lotus-white, text-sage-green)

3. **[Given]** Typography defined: H1=28px/700, H2=24px/600, H3=20px/600, Body=16px/400, Small=14px/400, Caption=12px/400 using Inter font
   **[When]** Developer adds typography scale to Tailwind theme config
   **[Then]** Typography tokens are available as utility classes

4. **[Given]** Spacing system based on 4px base unit
   **[When]** Developer configures spacing in Tailwind theme config
   **[Then]** Consistent spacing classes available

5. **[Given]** Responsive breakpoints required: mobile (<640px), tablet (640-1024px), desktop (>1024px)
   **[When]** Developer sets Tailwind responsive breakpoints
   **[Then]** Mobile-first responsive design works from 375px+

## Tasks / Subtasks

- [ ] Task 1: Configure Tailwind theme with Hoa Sen color palette
  - [ ] Task 1.1: Add all 7 Hoa Sen colors to theme.colors
  - [ ] Task 1.2: Ensure WCAG 2.1 AA contrast compliance
- [ ] Task 2: Configure typography system using Inter font
  - [ ] Task 2.1: Add Google Fonts Inter import
  - [ ] Task 2.2: Define font sizes (H1-H3, Body, Small, Caption)
  - [ ] Task 2.3: Set font weights (700, 600, 400)
- [ ] Task 3: Verify spacing base unit (4px) configuration
  - [ ] Task 3.1: Default Tailwind spacing is 4px - verify no override needed
- [ ] Task 4: Test design tokens with sample components
  - [ ] Task 4.1: Create test page showing all tokens in action
  - [ ] Task 4.2: Verify responsive breakpoints work from 375px+

## Dev Notes

### Design System Source

**UX Specification:** `_bmad-output/planning_artifacts/ux-design-specification.md`

#### Color Palette (Hoa Sen - Phong cách Thanh tịnh, Văn minh, Bình an)

| Color Name | Hex | Meaning | Usage |
|-----------|-----|---------|-------|
| Sen trắng (Lotus White) | #FEF7F7 | Thanh tịnh, thuần khiết | Background, cards |
| Sen hồng (Lotus Pink) | #E8B4B8 | Tinh tế, văn minh | Accent, highlights |
| Xanh thiên thanh (Soft Blue) | #5B9BD5 | Tin cậy, bình an | Primary buttons, links |
| Xanh trà (Sage Green) | #8FA998 | Tự nhiên, an lành | Success states |
| Vàng nhạt (Soft Gold) | #D4C4A8 | Trang nhã, văn minh | Icons, decorations |
| Xám ấm (Warm Gray) | #6B6B6B | Neutral, mềm mại | Body text |
| Đen nhạt (Soft Black) | #2D3748 | Headings | Headings |

#### Button Color Hierarchy

| Button Type | Color | Hex |
|-------------|-------|-----|
| Primary | Soft Blue | #5B9BD5 |
| Secondary | Sen Pink | #E8B4B8 |
| Ghost | Transparent | - |
| Danger | Red | #EF4444 |

#### Feedback Colors

| Feedback Type | Color | Hex |
|---------------|-------|-----|
| Success | Sage Green | #8FA998 |
| Error | Red | #EF4444 |
| Warning | Amber | #F59E0B |
| Info | Soft Blue | #5B9BD5 |

#### Typography Scale (Inter Font)

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Inter | 28px | Bold (700) |
| H2 | Inter | 24px | Semi-bold (600) |
| H3 | Inter | 20px | Semi-bold (600) |
| Body | Inter | 16px | Regular (400) |
| Small | Inter | 14px | Regular (400) |
| Caption | Inter | 12px | Regular (400) |

#### Spacing System

- Base unit: 4px (Tailwind default)
- Container max-width: 1280px
- Card padding: 16px / 24px
- Section spacing: 32px / 48px

#### Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| sm | < 640px | Mobile layout |
| md | 640-1024px | Tablet layout |
| lg | > 1024px | Desktop layout |

### Technical Requirements

**Architecture:** `_bmad-output/planning_artifacts/architecture.md`

- **Tech Stack:** Next.js 14 (App Router) + Tailwind CSS + TypeScript
- **Database:** Supabase PostgreSQL (NOT Prisma - use Supabase Client Direct)
- **Styling:** Tailwind CSS with custom config for Hoa Sen palette
- **Font:** Inter from Google Fonts
- **Accessibility:** WCAG 2.1 AA compliant

### Implementation Details

1. **Tailwind Configuration Location:** `tailwind.config.ts` (or `tailwind.config.js`)
2. **Font Import:** Add Inter font in `app/layout.tsx` via Google Fonts or `globals.css`
3. **Color Naming Convention:** Use semantic names (lotus-white, sage-green) in addition to descriptive (primary, secondary)
4. **Extend vs Override:** Use `theme.extend.colors` to add custom colors without overriding Tailwind defaults

### Testing Standards

- Verify all colors render correctly with proper contrast ratios (≥4.5:1 for text)
- Test typography scale across all breakpoints
- Ensure mobile responsiveness works from 375px width
- Verify touch targets are ≥44px on mobile

### Project Structure Notes

```
src/
├── app/
│   ├── layout.tsx          # Add Inter font import here
│   └── globals.css         # Tailwind directives
├── components/
│   └── ui/                # Design System components (Story 10.2)
├── lib/
│   └── supabase/          # Supabase client + types
└── tailwind.config.ts      # Tailwind theme configuration
```

### Architecture Compliance

- **DO NOT use Prisma** - Use Supabase Client Direct with TypeScript types (see architecture.md step 1)
- **Use Tailwind CSS** - Already selected in UX Design
- **Follow naming conventions** from architecture.md: files=kebab-case, components=PascalCase

### References

- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Color-System---Phong-cach-Hoa-Sen`
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Typography-System`
- UX Design: `_bmad-output/planning_artifacts/ux-design-specification.md#Responsive-Strategy`
- Architecture: `_bmad-output/planning_artifacts/architecture.md#Tech-Stack-Final`
- Architecture: `_bmad-output/planning_artifacts/architecture.md#Implementation-Patterns--Consistency-Rules`

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List