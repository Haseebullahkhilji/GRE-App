# SYSTEM_ARCHITECTURE.md

# GRE Tutoring SaaS — System Architecture (Byjus Module Merge)

> This document supersedes the original `SYSTEM_ARCHITECTURE.md`. Core architecture principles, tenancy model, and stack **are unchanged** — see §0. New modules (§4b) and their supporting tables/flows are additive.

## 0. What Did and Didn't Change

**Unchanged (GRE's original architecture — do not alter without a documented reason per RULES.md §3):**
- Single-tenant model — one business serving individual students directly. No `tenant_id`, no institute/multi-tenant RLS pattern.
- Next.js + TypeScript web app, Supabase (Postgres, Auth, RLS, Storage) backend.
- Entitlement-based access control, provider-abstracted payments, server-side price/payment verification.
- Dedicated DRM video provider (not plain signed URLs) for protected lessons.
- `Course → Sub-course (44, data-driven) → Lesson → Video / Quiz / Question` domain model.

**Added (from Byjus Platform, scoped to fit a single-tenant product):**
- New domain modules: Gamification & Engagement, Live Classes & Doubt Resolution, Adaptive Assessment v1, Parent Connect, Personalization/AI, Career Guidance.
- Supporting infrastructure: live-streaming provider, WhatsApp/push notification channels, `pg_cron` recurring jobs, PostHog-style product analytics, Claude API for AI-assisted doubt resolution.

**Explicitly excluded:**
- Byjus's multi-tenancy layer (`tenants`, `memberships`, per-tenant RLS).
- The Institute Administration / ERP half (admissions, fee structures, library, staff/SIS, generic forms). GRE sells directly to individual GRE candidates, not to institutes — this module has no persona in GRE's PRD. If B2B/institute sales become a real goal later, that is a scope change requiring its own decision record, not a silent addition.

## 1. Architecture Principles

The system must be:
- Modular.
- Secure.
- API-driven.
- Database-first.
- Scalable.
- Testable.
- Easy for AI coding agents to understand.
- Easy to deploy and maintain.

## 2. Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Web | Next.js + TypeScript | Unchanged from original GRE architecture |
| Styling | Tailwind CSS | Tokens driven by `DESIGN.md` |
| UI kit | shadcn/ui | |
| Backend | Supabase — Postgres, Auth, RLS, Storage, Edge Functions where appropriate | |
| Validation | Zod | All external input: forms, API input, webhooks |
| Forms | React Hook Form | |
| Server/data state | Lightweight server-state layer only where needed; avoid a large global state library by default | |
| Rate limiting / temp security state | Redis-compatible service (e.g. Upstash) when needed | |
| Video (protected lessons) | Dedicated DRM provider (e.g. VdoCipher-class) | Unchanged — stricter than signed-URL-only approaches |
| Live classes | LiveKit or 100ms | New — cost-sensitive for Pakistan market, both support recording |
| Recorded live-class playback | Same DRM/CDN path as regular lessons once archived | Do not introduce a second, weaker video path |
| Notifications | WhatsApp Business API, Web/Firebase Push, email (existing provider) | New — mainly for Parent Connect and streak/reminder nudges |
| AI | Claude API | New — first-response doubt resolution, escalates to a human tutor |
| Analytics | Existing analytics provider + Postgres materialized views; PostHog (self-hosted) optional | |
| Recurring jobs | `pg_cron` | New — streak resets, leaderboard recalculation, adaptive-session cleanup |
| Testing | Vitest + Playwright | Unchanged |
| Mobile | Flutter, introduced after web MVP validation | Unchanged (Phase 16) |

## 3. High-Level Architecture

```text
Student
   │
   ▼
Web / Mobile App
   │
   ▼
Application/API Layer
   │
   ├───────────┬─────────────┬──────────────┬───────────────┬──────────────┐
   ▼           ▼             ▼              ▼               ▼              ▼
 Auth      Business Logic  Video Auth    Payments      Live Classes    AI / Doubt
   │           │             │              │               │              │
   ▼           ▼             ▼              ▼               ▼              ▼
Supabase   PostgreSQL     DRM Provider   Gateways     LiveKit/100ms    Claude API
 Auth          │
              ├── Courses / Sub-courses / Lessons
              ├── Entitlements
              ├── Orders / Payments
              ├── Progress
              ├── Quizzes / Adaptive Assessment
              ├── Gamification (points, badges, streaks, leaderboards)
              ├── Live Classes & Doubt Threads
              ├── Parent Connect
              └── Audit Logs
```

## 4a. Core Domain Modules (unchanged)

- Authentication, Users, Roles.
- Courses, Sub-courses, Lessons, Videos.
- Questions, Quizzes, Progress.
- Commerce, Orders, Payments, Entitlements, Coupons.
- Security, Sessions, Devices, Audit Logs.
- Administration (course/content/commerce admin only — not institute ERP).

## 4b. New Domain Modules (from Byjus)

1. **Gamification & Engagement** — points, badges, streaks, leaderboards, milestone celebrations.
2. **Live Classes & Doubt Resolution** — scheduling, streaming, recordings, attendance, doubt threads tied to a lesson/topic.
3. **Adaptive Assessment v1** — rule-based difficulty adjustment on top of the existing quiz/question engine (no ML in v1).
4. **Parent Connect** — optional linked accounts for a student's parent/guardian, read-only progress feed, WhatsApp/push notifications. Flagged as a lower-confidence fit for GRE's adult applicant audience — see `MEMORY.md` Pending Decisions.
5. **Personalization & AI** — Claude-powered first-response doubt resolution (escalates to a human tutor), personalized "recommended next lesson" based on performance history.
6. **Career Guidance** — assessment → recommendation, scoped to graduate-program guidance rather than K-12 career paths.

## 5. Database Tables

### Core (unchanged)
```text
profiles
roles
user_roles

courses
sub_courses
lessons
lesson_resources

videos
video_assets

questions
question_options
quizzes
quiz_questions
quiz_attempts
question_attempts

course_progress
lesson_progress

products
product_items
carts
cart_items

orders
order_items
payments
payment_events
refunds

entitlements

coupons
coupon_redemptions

user_sessions
user_devices
security_events

notifications
audit_logs
```

### New — Adaptive Assessment
```text
adaptive_sessions
adaptive_session_events
```

### New — Gamification
```text
badges
user_badges
points_ledger
streaks
leaderboards
leaderboard_entries
```

### New — Live Classes & Doubt Resolution
```text
live_classes
live_class_sessions
attendance
class_recordings

doubt_threads
doubt_messages
doubt_attachments
```

### New — Parent Connect
```text
parent_student_links
parent_notifications
```

### New — Personalization & Career Guidance
```text
learning_recommendations
career_assessments
career_recommendations
ai_doubt_responses
```

## 6. Relationships (extended)

```text
Course
  │
  └── SubCourse
       │
       ├── Lessons
       │    ├── Videos
       │    └── DoubtThreads
       │
       └── Quizzes
            ├── Questions
            └── AdaptiveSessions

User (Student)
  ├── Orders / Payments / Entitlements
  ├── Progress
  ├── Sessions / Devices
  ├── Quiz Attempts
  ├── PointsLedger → Streaks → LeaderboardEntries
  ├── Attendance (LiveClassSessions)
  └── ParentStudentLinks → Parent (read-only)
```

## 7. Entitlement Architecture (unchanged)

```text
entitlements
- id
- user_id
- type
- course_id
- sub_course_id
- source
- source_reference
- status
- granted_at
- expires_at
- revoked_at
- created_at
- updated_at
```

Types: `COMPLETE_COURSE`, `SUB_COURSE`, `ADMIN_GRANT`, `PROMOTIONAL`.

Live-class access and gamification rewards are informational, not access-granting — they never substitute for an entitlement check on protected content.

## 8. Order & Payment Architecture (unchanged)

Order/order_items/price-snapshot rules are unchanged from the original document. Payment gateway interface:

```ts
interface PaymentGateway {
  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;
  verifyPayment(input: VerifyPaymentInput): Promise<VerifyPaymentResult>;
  refundPayment(input: RefundPaymentInput): Promise<RefundPaymentResult>;
  handleWebhook(input: WebhookInput): Promise<WebhookResult>;
}
```

Implementations: `EasypaisaGateway`, `JazzCashGateway`, `CardGateway`, `ManualPaymentGateway`. Webhook handling must be idempotent — re-delivery must never double-grant an entitlement.

## 9. Live Class Flow (new)

```text
Tutor schedules a live class (tied to a sub-course/topic)
        ↓
Students with an active entitlement to that sub-course are notified
        ↓
LiveKit/100ms room created at start time
        ↓
Session runs; attendance recorded
        ↓
Recording lands in storage
        ↓
Recording is pushed through the same DRM/entitlement path as regular lessons
        ↓
Linked back to the lesson/topic for later doubt resolution
```

## 10. Doubt Resolution Flow (new)

```text
Student posts a doubt against a lesson/topic
        ↓
Claude API generates a first-pass response
        ↓
If confidence is low OR student requests a human → escalate to tutor
        ↓
Tutor response recorded in doubt_threads
        ↓
Thread remains attached to the lesson for future students (optional, moderated)
```

## 11. Gamification Flow (new)

```text
Student completes a lesson / quiz / streak milestone
        ↓
Server-side event recorded in points_ledger
        ↓
pg_cron recalculates leaderboard_entries (never computed client-side)
        ↓
Badge criteria evaluated server-side → user_badges row created
        ↓
Client renders celebration animation (cosmetic only — no access implication)
```

## 12. Video Access Flow (unchanged)

```text
Student opens lesson
        ↓
Authenticate → Load lesson → Check entitlement
        ↓
Check account/session policy
        ↓
Generate temporary playback authorization
        ↓
DRM Provider → Secure player → Playback
```

No permanent premium video URLs, for regular lessons or archived live-class recordings.

## 13. Security Architecture (unchanged, extended)

Everything from the original document applies unchanged, plus:
- Rate limiting on AI (doubt-resolution) and live-class scheduling endpoints, not just payment endpoints.
- Live-streaming provider credentials treated the same as DRM/payment secrets — never exposed client-side.
- Parent Connect access is strictly read-only and requires an explicit, revocable link between parent and student account — never inferred from email domain or self-declared relationship.

## 14. Recommended Repository Structure

```text
gre-tutoring/
│
├── apps/
│   ├── web/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── courses/
│   │   │   ├── lessons/
│   │   │   ├── quizzes/
│   │   │   ├── adaptive-assessment/      # new
│   │   │   ├── progress/
│   │   │   ├── checkout/
│   │   │   ├── payments/
│   │   │   ├── security/
│   │   │   ├── gamification/             # new
│   │   │   ├── live-classes/             # new
│   │   │   ├── doubt-resolution/         # new
│   │   │   ├── parent-portal/            # new
│   │   │   ├── personalization/          # new
│   │   │   ├── career-guidance/          # new
│   │   │   └── admin/
│   │   ├── lib/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── tests/
│   │
│   └── mobile/
│       └── flutter-app/
│
├── packages/
│   ├── types/
│   ├── validation/
│   ├── ui/
│   └── config/
│
├── supabase/
│   ├── migrations/
│   ├── functions/
│   │   ├── process-payment/
│   │   ├── video-auth/
│   │   ├── ai-doubt-resolution/          # new
│   │   ├── send-notification/            # new
│   │   └── recompute-leaderboard/        # new (pg_cron trigger)
│   ├── seed/
│   └── config.toml
│
├── docs/
│   ├── PRD.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── RULES.md
│   ├── PHASES.md
│   ├── DESIGN.md
│   └── MEMORY.md
│
├── .env.example
├── README.md
├── package.json
└── turbo.json
```

## 15. Service Organization

```text
authService
courseService
lessonService
quizService
adaptiveAssessmentService     # new
progressService
checkoutService
paymentService
entitlementService
videoService
liveClassService              # new
doubtResolutionService        # new
gamificationService           # new
parentConnectService          # new
personalizationService        # new
careerGuidanceService         # new
notificationService
securityService
adminService
```

Keep business logic out of UI components.

## 16. Deployment

```text
Web           → Vercel or equivalent
Auth + DB     → Supabase
Video         → DRM Provider
Live Classes  → LiveKit / 100ms
Payments      → Easypaisa / JazzCash / Card / Manual
AI            → Claude API
Notifications → WhatsApp Business API + push + email
Monitoring    → Error tracking + analytics
```

## 17. Architecture Rules

- Keep domains separated; new modules get their own `features/` folder and service — never bolted onto an existing one.
- Prefer explicit interfaces.
- Keep security checks close to protected operations.
- Use migrations for all database changes.
- Keep provider-specific code (DRM, live-streaming, payments, AI) inside adapters.
- Make business logic testable without the UI.
- Keep external integrations replaceable.
- Gamification, Parent Connect, and Personalization modules must never become a second path to content access — entitlement checks remain the single source of truth.
