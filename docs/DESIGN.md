# DESIGN.md

# GRE Tutoring SaaS — Design System (Byjus UI Merge)

> Structure, typography, spacing, components, motion, and accessibility rules are adopted from the Byjus Platform design system. **Only the color theme changes** — GRE keeps its own academic, trustworthy palette instead of Byjus's indigo/violet/amber. Page inventory is expanded to cover the new modules (gamification, live classes, doubt resolution, parent connect).

## 1. Design Philosophy

Two registers on one shared token system:

- **Learner-facing** (student dashboard, courses, quizzes, gamification, live classes): warm, encouraging, motivating — closer to a well-made consumer app than enterprise software, but never juvenile. GRE's audience is adult graduate-school applicants, so "warm and encouraging" stays a notch more mature than a K-12 product: confident and premium rather than cartoonish.
- **Admin/tutor-facing** (course CMS, commerce/payment admin, live-class scheduling, doubt moderation): calm, dense, efficient. Prioritizes scanability and speed over delight.

Both registers share the same color tokens, type scale, and spacing units — only density and motion differ.

## 2. Color System — GRE Palette (replaces Byjus's indigo/violet/amber)

| Token | Hex | Use |
|---|---|---|
| `primary` | `#2563EB` (action blue) | Primary buttons, links, active states |
| `secondary` | `#172554` (navy) | Headings, admin emphasis, secondary actions/outline buttons |
| `accent` | `#D97706` (amber-gold) | Gamification only — badges, streak flames, "claim reward" CTAs. Never used for standard UI actions, so it can't be confused with `warning`. |
| `success` | `#16A34A` (emerald) | Correct answers, payment success, lesson/course completion |
| `warning` | `#F59E0B` (amber) | Pending states, upcoming deadlines, low-attempts-remaining |
| `error` | `#DC2626` (red) | Errors, failed payments, incorrect answers |
| `info` | `#0284C7` (sky) | Informational banners, tips, AI-generated-answer labels |
| `background` | `#F8FAFC` | App background |
| `surface` | `#FFFFFF` | Cards, panels, modals |
| `text-primary` | `#0F172A` | Main text |
| `text-secondary` | `#64748B` | Secondary/muted text |
| `neutral-50 → neutral-900` | Slate scale (`#F8FAFC` → `#0F172A`) | Backgrounds, borders, dividers |

Use semantic meaning consistently — `accent` never substitutes for `primary`, and `warning`/`accent` are visually distinct even though both sit in the amber family.

**Dark mode:** invert the neutral scale; reduce saturation of `primary`, `secondary`, and `accent` by ~10% so they don't vibrate against dark backgrounds.

This is GRE's own palette — academic and trustworthy — carried forward unchanged from the original design system, just reorganized into Byjus's token naming convention so the two systems stay structurally comparable.

## 3. Typography

| Role | Font | Notes |
|---|---|---|
| Headings (learner-facing) | Poppins | Modern, geometric, friendly without being childish — better fit than a very rounded display face for an adult applicant audience |
| Headings (admin/tutor-facing) | Inter (semibold) | Same font as body, heavier weight, calmer admin feel |
| Body (everywhere) | Inter | Legible at small sizes; works well in dense admin tables |
| Urdu content (Phase 18) | Noto Nastaliq Urdu | Test line-height carefully — Nastaliq needs more vertical space than Latin scripts |

**Type scale** (rem, 16px base): `h1: 2.5`, `h2: 2`, `h3: 1.5`, `h4: 1.25`, `body-lg: 1.125`, `body: 1`, `body-sm: 0.875`, `caption: 0.75`.

**Weights:** 400 regular, 500 medium, 600 semibold, 700 bold. Avoid excessive bold text; don't introduce a fifth weight without a specific reason.

## 4. Spacing & Grid

- Base unit: 4px. Core scale: `4, 8, 12, 16, 24, 32, 48, 64`. An additional `80` is available for large hero/section spacing only.
- Web: 12-column grid. Breakpoints — mobile `<640px`, tablet `640–1024px`, desktop `>1024px`.
- Design mobile-first; respect safe-area insets on mobile web and the future Flutter app.

## 5. Border Radius

```text
Small:  6px   — admin cards, inputs, dense tables
Medium: 10px  — buttons, default cards
Large:  14px  — student course/lesson cards
XL:     20px  — hero panels, feature cards, badge/reward cards
```

Learner-facing surfaces default to Large/XL; admin-facing surfaces default to Small/Medium.

## 6. Buttons

| Variant | Use |
|---|---|
| Primary (filled, `primary` blue) | Purchase, continue learning, submit, save, main CTA |
| Secondary (outline, `secondary` navy) | Back, cancel, secondary actions |
| Destructive (filled, `error` red) | Delete, revoke access, irreversible actions — used only for these |
| Gamified (filled, `accent` amber-gold) | "Claim badge," "Claim reward" — small bounce animation on success, never on every view |

All buttons need explicit Default, Hover, Focus, Disabled, and Loading states. `rounded-lg` (Medium radius) by default.

## 7. Forms

Every form provides: label, input, helpful placeholder where useful, validation, error message, focus state, disabled/loading state. Never rely on placeholder text alone as a label.

## 8. Components

- **Cards:** Learner-facing (course/lesson/badge tiles) — soft shadow, Large/XL radius, generous padding. Admin-facing (tables, stat tiles) — flatter, denser, minimal shadow, Small/Medium radius.
- **Progress:** Circular progress rings for course/lesson completion and streaks on the learner side. Linear progress bars for admin metrics (revenue, completion rate, attendance-equivalent for live classes).
- **Badges/gamification:** Colorful, icon + label, small pop/scale animation on first earn only.
- **Data tables (admin):** Dense, sortable, sticky header, zebra striping. No decorative motion.
- **Doubt threads:** Chat-like thread UI, clear visual/text label distinguishing an AI-generated first response from a human tutor response (never color alone — see Accessibility).
- **Live class cards:** Show scheduled time, tutor, topic, join/replay state, and entitlement status clearly (locked state uses the same visual language as locked course cards).

## 9. Motion

- Learner-facing: playful micro-interactions welcome — a pop on quiz completion, an animated progress ring filling in, a streak flame icon, a leaderboard-rank-change animation.
- Admin/tutor-facing: minimal — fades/slides for transitions only, no decorative animation. Favor speed.
- Preferred duration: 150–300ms.
- Always respect the OS-level "reduce motion" setting; every animated element needs a static fallback.

## 10. Accessibility

- Minimum contrast: 4.5:1 for body text, 3:1 for large text and icons.
- Touch targets ≥ 44px on mobile.
- Any color-coded status (correct/incorrect, paid/unpaid, AI vs. human response, live/ended class) must also carry a text or icon indicator — never color alone.
- Semantic HTML, keyboard navigation, visible focus, accessible labels, appropriate ARIA, screen-reader-friendly controls throughout.

## 11. Content Design Rules

Use clear headings, short paragraphs, action-oriented button labels, consistent terminology.

Preferred: `Continue Learning`, `Start Quiz`, `View Course`, `Complete Lesson`, `Join Live Class`, `Ask a Doubt`, `Claim Badge`.

Avoid vague labels: `Click Here`, `Go`, `Do It`.

## 12. Page Inventory (expanded for new modules)

### Public site
- Landing page
- Course catalog
- Course detail / pricing
- FAQ
- Contact
- Login / Register / Password reset

### Student — core (unchanged from original)
- Dashboard home (`Continue Learning → My Courses → Progress → Performance → Recommended Next`)
- My Courses
- Course detail (sub-course list, progress)
- Lesson/video player page
- Quiz player + result review
- Progress dashboard
- Cart / Checkout / Order history
- Profile & settings

### Student — new (Byjus-derived modules)
- **Dashboard home (Byjus-style)** — adds a streak/points summary strip and a "recommended next" module powered by personalization, above the existing course-progress sections
- Badges & achievements page (earned + locked badges, progress toward next)
- Leaderboard page (class/cohort-scoped, not cross-tenant since GRE is single-tenant)
- Live classes — upcoming schedule, join screen, replay library
- Doubt threads — per-lesson thread list, thread detail (AI + tutor responses), "ask a doubt" composer
- Parent Connect — link-a-parent flow, parent-side read-only dashboard (separate account type)
- Career guidance — assessment flow, recommendation summary
- Notification preferences (WhatsApp/push/email toggles)

### Admin/tutor — core (unchanged, dense register)
- Course/sub-course/lesson CMS
- Video management
- Question/quiz CMS
- Orders, payments, refunds
- Student directory + profile drill-down
- Coupon management
- Audit log viewer
- Business analytics dashboard

### Admin/tutor — new (Byjus-derived modules)
- Live class scheduler & attendance report
- Doubt moderation queue (review AI responses, respond as tutor, escalate/close threads)
- Gamification config (badge rules, point values) — admin-configurable, not hardcoded
- Leaderboard moderation (reset/exclude entries when needed)
- Parent-link oversight (view/revoke links, audit trail)

## 13. Starter Tokens (Tailwind)

```js
// tailwind.config.js (excerpt)
theme: {
  extend: {
    colors: {
      primary: '#2563EB',
      secondary: '#172554',
      accent: '#D97706',
      success: '#16A34A',
      warning: '#F59E0B',
      error: '#DC2626',
      info: '#0284C7',
      background: '#F8FAFC',
      surface: '#FFFFFF',
    },
    fontFamily: {
      heading: ['Poppins', 'sans-serif'],
      'heading-admin': ['Inter', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
      urdu: ['Noto Nastaliq Urdu', 'serif'],
    },
    borderRadius: {
      sm: '6px',
      md: '10px',
      lg: '14px',
      xl: '20px',
    },
    spacing: {
      // 4px base scale — extend Tailwind's default rather than replace it
    },
  },
},
```

## 14. Visual Rules (unchanged)

Avoid: excessive gradients, glassmorphism everywhere, huge shadows, random colors, random fonts, inconsistent icon sets, excessive rounded cards, over-animation, generic AI-generated visual patterns.

The product should look like a serious educational technology platform that also knows how to keep a student motivated — not a gamified toy and not a sterile enterprise tool.
