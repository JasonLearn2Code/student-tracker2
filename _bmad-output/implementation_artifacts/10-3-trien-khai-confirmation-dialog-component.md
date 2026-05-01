---
story_id: "10.3"
story_key: "10-3-trien-khai-confirmation-dialog-component"
epic_id: "10"
epic_title: "UX & Design System"
status: ready-for-dev
priority: high
created_date: "2026-05-01"
last_updated: "2026-05-01"
owner: developer
---

# Story 10.3: Triển khai Confirmation Dialog Component

## Story Header

| Field | Value |
|-------|-------|
| **Story ID** | 10.3 |
| **Epic** | 10 - UX & Design System |
| **Story Key** | 10-3-trien-khai-confirmation-dialog-component |
| **User Story** | Là một Developer, tôi muốn triển khai ConfirmActions component theo UX spec, để đảm bảo UX nhất quán cho các action cần xác nhận. |
| **Priority** | High |
| **Status** | ready-for-dev |
| **Estimated Effort** | 2-4 giờ |

---

## Acceptance Criteria (BDD)

```gherkin
Given FR68 yêu cầu confirmation trước khi xóa
When Developer triển khai ConfirmActions component
Then Mọi action xóa đều có confirmation dialog nhất quán
```

**Chi tiết AC:**

1. **Given** Người dùng bấm nút xóa (delete/hủy)
2. **When** Hệ thống hiển thị confirmation dialog
3. **Then** Người dùng phải xác nhận hoặc hủy trước khi action được thực thi

**Kiểm thử:**
- Dialog hiện đúng khi bấm nút xóa
- Nút "Xác nhận" thực thi action và đóng dialog
- Nút "Hủy" đóng dialog và không thực thi action
- Dialog đóng khi bấm ngoài vùng modal (backdrop click)
- Dialog hỗ trợ keyboard (Escape đóng, Tab di chuyển)
- Responsive trên mobile (375px+)

---

## Functional Requirements Coverage

| FR | Mô tả | Story Contribution |
|----|-------|-------------------|
| FR68 | System hiển thị confirmation trước khi xóa | Triển khai ConfirmActions component cho mọi action xóa |
| FR69 | Soft delete thay vì hard delete | ConfirmActions được dùng kết hợp với soft delete logic |

---

## Technical Requirements

### Tech Stack
- **Framework:** Next.js 16.2.4 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Component Pattern:** Client Component (vì cần interactivity)

### File Location
```
student-tracker/src/components/ui/
```

### Component API Design

```typescript
interface ConfirmDialogProps {
  /** Tiêu đề của dialog */
  title: string;
  /** Nội dung mô tả */
  description: string;
  /** Nút xác nhận - label */
  confirmLabel?: string;
  /** Nút hủy - label */
  cancelLabel?: string;
  /** Loại action để hiển thị màu phù hợp */
  variant?: 'danger' | 'warning' | 'info';
  /** Callback khi người dùng xác nhận */
  onConfirm: () => void;
  /** Callback khi người dùng hủy */
  onCancel?: () => void;
  /** Mở/đóng dialog */
  open: boolean;
}
```

### Component Usage Pattern

```typescript
'use client';

import { useState } from 'react';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

export function ExampleDeleteButton() {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    // Thực hiện delete logic
    await deleteRecord();
    setShowConfirm(false);
  };

  return (
    <>
      <button onClick={() => setShowConfirm(true)}>Xóa</button>
      <ConfirmDialog
        title="Xác nhận xóa"
        description="Bạn có chắc chắn muốn xóa bản ghi này? Hành động này không thể hoàn tác."
        variant="danger"
        open={showConfirm}
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}
```

### Design System Integration

**Color Palette (Hoa Sen):**
- Danger: `#EF4444` (Đỏ - cho nút xóa)
- Warning: `#F59E0B` (Vàng cam - cho cảnh báo)
- Background: `#FEF7F7` (Sen trắng)

**Spacing & Typography:**
- Sử dụng Tailwind CSS v4 default tokens
- Font: sans-serif default
- Mobile-first: 375px+ breakpoints

### Accessibility Requirements (WCAG 2.1 AA)
- Dialog có `role="dialog"` và `aria-modal="true"`
- Focus được trap trong dialog khi mở
- Tiêu đề có `aria-labelledby`
- Keyboard: Escape đóng, Tab navigation
- Backdrop click để đóng
- Color contrast ratio ≥ 4.5:1

---

## Developer Context

### Project Structure Reference
```
student-tracker/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (dashboard)/       # Protected pages
│   │   └── ...
│   ├── components/
│   │   ├── ui/                # ← Tạo mới: Design System components
│   │   ├── forms/             # Đã có: UserCreateForm.tsx
│   │   └── features/
│   ├── lib/
│   │   └── auth-context.tsx   # Đã có
│   └── ...
```

### Existing Patterns
- Sử dụng `'use client'` directive cho interactive components
- Props interface định nghĩa rõ ràng
- Tailwind CSS cho styling (v4)
- Không có component library bên ngoài - tự xây dựng

### Component Naming
- PascalCase: `ConfirmDialog.tsx`
- File: kebab-case pattern nhưng component vẫn PascalCase

---

## Implementation Notes

### Bước triển khai đề xuất

1. **Tạo folder `src/components/ui/`** nếu chưa có
2. **Tạo file `confirm-dialog.tsx`** với:
   - Modal/Dialog component với backdrop
   - Props interface
   - Tailwind styling
   - Accessibility attributes
3. **Tạo file `index.ts`** export component
4. **Tạo stories cho test** (optional)
5. **Tích hợp vào các trang sử dụng**:
   - Xóa học viên (students page)
   - Xóa lịch học (schedules page)
   - Xóa lịch chăm sóc (care-schedules page)
   - Xóa chương trình/nhóm (programs page)
   - Xóa người dùng (users page)

### Testing Checklist
- [ ] Unit test component rendering
- [ ] Test onCancel callback
- [ ] Test onConfirm callback
- [ ] Test keyboard (Escape, Tab)
- [ ] Test backdrop click
- [ ] Test responsive (375px, 768px, 1024px)
- [ ] Test accessibility (screen reader)

---

## Previous Story Intelligence

**Epic 10 stories đã tạo trước đó:**
- Story 10.1: Triển khai Design System (Colors, Typography, Spacing) - Cần triển khai trước
- Story 10.2: Triển khai reusable UI components - Cần triển khai trước

**Lưu ý:** Story 10.3 nên được triển khai SAU Story 10.1 và 10.2 để:
1. Design tokens (colors, spacing) đã được setup trong Tailwind
2. Có base UI components để tham khảo pattern

---

## Related FRs & Dependencies

| Related | Description |
|---------|-------------|
| FR68 | System hiển thị confirmation trước khi xóa |
| FR69 | Soft delete thay vì hard delete |
| Epic 9 Story 9.2 | Admin xem lịch sử hoạt động (sử dụng ConfirmDialog) |
| Epic 9 Story 9.3 | Soft delete implementation (sử dụng ConfirmDialog) |

---

## File Structure to Create

```
student-tracker/src/components/ui/
├── confirm-dialog.tsx    # Main component
└── index.ts              # Export file
```

---

## Definition of Done

- [ ] Component được tạo trong `src/components/ui/`
- [ ] Props interface định nghĩa rõ ràng
- [ ] Tailwind CSS v4 styling đúng Hoa Sen palette
- [ ] Responsive trên 375px+
- [ ] Keyboard support (Escape, Tab)
- [ ] Backdrop click đóng dialog
- [ ] Accessibility: role="dialog", aria-modal, focus trap
- [ ] Export được sử dụng trong ít nhất 1 trang
- [ ] Code tuân thủ project conventions

---

**Ghi chú thêm:**
ConfirmDialog là một trong những core components cần thiết cho UX nhất quán theo FR68. Component này sẽ được sử dụng rộng rãi trong toàn bộ ứng dụng cho các action xóa và hủy.