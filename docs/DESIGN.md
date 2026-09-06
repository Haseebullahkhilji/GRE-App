# DESIGN.md

# GRE Tutoring SaaS — Design System

## 1. Design Direction

The product should feel:
- Academic.
- Premium.
- Modern.
- Trustworthy.
- Focused.
- Clean.
- Professional.
- Results-oriented.

Avoid a generic gaming, crypto, or overly decorative dashboard aesthetic.

## 2. Brand Personality

Primary qualities:
```text
Trustworthy
Intelligent
Focused
Modern
Accessible
Results-oriented
```

## 3. Color System

### Primary Navy
```text
#172554
```

### Primary Action Blue
```text
#2563EB
```

### Background
```text
#F8FAFC
```

### Surface
```text
#FFFFFF
```

### Main Text
```text
#0F172A
```

### Secondary Text
```text
#64748B
```

### Success
```text
#16A34A
```

### Warning
```text
#F59E0B
```

### Error
```text
#DC2626
```

Use semantic meaning consistently.

## 4. Typography

Primary font:
```text
Inter
```

Keep typography consistent across web and, where practical, mobile.

### Type Scale
```text
Display: 48–56px
H1: 36–44px
H2: 30–36px
H3: 24–28px
H4: 20–22px
Body: 16px
Small: 14px
Caption: 12px
```

### Weights
```text
Regular: 400
Medium: 500
Semibold: 600
Bold: 700
```

Avoid excessive bold text.

## 5. Spacing Scale

Use:
```text
4
8
12
16
24
32
48
64
80
```

Maintain consistent rhythm.

## 6. Border Radius

```text
Small: 6px
Medium: 10px
Large: 14px
XL: 20px
```

Prefer medium/large for cards and primary surfaces.

## 7. Buttons

### Primary
Use for:
- Purchase.
- Continue learning.
- Submit.
- Save.
- Main CTA.

### Secondary
Use for:
- Back.
- Cancel.
- Secondary actions.

### Destructive
Use only for:
- Delete.
- Revoke access.
- Irreversible actions.

Buttons must have clear:
- Default.
- Hover.
- Focus.
- Disabled.
- Loading states.

## 8. Forms

Every form should provide:
- Label.
- Input.
- Helpful placeholder where useful.
- Validation.
- Error message.
- Focus state.
- Disabled/loading state.

Do not rely only on placeholder text as a label.

## 9. Dashboard

Student dashboard priority:
```text
Continue Learning
↓
My Courses
↓
Progress
↓
Performance
↓
Recommended Next Actions
```

Keep the dashboard focused rather than metric-heavy.

## 10. Course Cards

Display:
- Title.
- Short description.
- Lesson count.
- Progress.
- Price when not purchased.
- Continue button when owned.
- Clear purchase/access state.

## 11. Video Page

Recommended structure:
```text
┌──────────────────────────────────────────┐
│                 VIDEO                    │
│                                          │
└──────────────────────────────────────────┘

Lesson Title

[Previous] [Mark Complete] [Next]

──────────────────────────────────────────

Course Progress

Lesson Navigation
```

Video should remain the main focus.

## 12. Progress Visualization

Prefer:
- Progress bars.
- Percentages.
- Completion badges.
- Simple performance summaries.

Avoid overloading students with unnecessary charts.

## 13. Pricing Page

Clearly separate:
```text
Complete Course
```
from:
```text
Individual Sub-courses
```

Communicate value clearly and never display misleading discount calculations.

## 14. Checkout

Clearly show:
```text
Items
Subtotal
Discount
Total
Payment Method
Payment State
```

Do not hide fees or unexpected charges.

## 15. Admin Interface

Admin UI can be denser than student UI.

Use:
- Tables.
- Search.
- Filters.
- Bulk actions.
- Metrics.
- Clear forms.

Student UI:
```text
Simple
Focused
Learning-first
```

Admin UI:
```text
Dense
Operational
Efficient
```

## 16. Responsive Design

```text
Mobile: 320–767px
Tablet: 768–1023px
Desktop: 1024px+
```

Design mobile-first.

## 17. Accessibility

Minimum expectations:
- Semantic HTML.
- Keyboard navigation.
- Visible focus.
- Accessible labels.
- Appropriate ARIA.
- Strong contrast.
- Screen-reader-friendly controls.

## 18. Animation

Use subtle animation.

Preferred duration:
```text
150–300ms
```

Good uses:
- Page transitions.
- Modals.
- Toasts.
- Progress changes.
- Hover states.

Avoid animating every element.

## 19. Visual Rules

Avoid:
- Excessive gradients.
- Glassmorphism everywhere.
- Huge shadows.
- Random colors.
- Random fonts.
- Inconsistent icon sets.
- Excessive rounded cards.
- Over-animation.
- Generic AI-generated visual patterns.

The product should look like a serious educational technology platform.

## 20. Content Design Rules

Use:
- Clear headings.
- Short paragraphs.
- Action-oriented button labels.
- Consistent terminology.

Preferred:
```text
Continue Learning
Start Quiz
View Course
Complete Lesson
```

Avoid vague labels:
```text
Click Here
Go
Do It
```
