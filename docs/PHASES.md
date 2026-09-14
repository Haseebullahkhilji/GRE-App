# PHASES.md

# GRE Tutoring SaaS — Development Phases (Byjus Module Merge)

Phases 0–12 are unchanged from the original roadmap and already largely complete (see `MEMORY.md`). Phases 13–15 and 17–18 are new, adapted from the Byjus Platform module set to fit a single-tenant product. Mobile (previously Phase 13) moves to Phase 16 so the web product absorbs the new modules before mobile parity work starts.

## Phase Rules

Do not start a future phase because a feature "would be nice to have." Each phase must:
1. Have a defined goal.
2. Have explicit acceptance criteria.
3. Be tested.
4. Leave the repository in a working state.
5. Update `MEMORY.md`.

---

## Phase 0 — Product Foundation
Repository, monorepo structure, docs, TypeScript, linting, formatting, env config, CI.
**Deliverable:** Clean development environment.

## Phase 1 — Database Foundation
Core schema: profiles, roles, courses, sub-courses, lessons, videos, questions, quizzes, progress, products, cart, orders, payments, entitlements, coupons, sessions, devices, audit logs.
**Deliverable:** Version-controlled migrations with RLS.

## Phase 2 — Authentication
Registration, login, logout, password reset, email verification, profile setup, protected routes, admin auth/authorization.
**Deliverable:** Working authentication and role-aware access.

## Phase 3 — Course CMS
Admin can create/edit courses, sub-courses, lessons, reordering, publish/unpublish, pricing, video/quiz references.
**Deliverable:** Admin can manage all 44 sub-courses without database edits.

## Phase 4 — Student Learning Experience
Dashboard, catalog, My Courses, course detail, lesson navigation, progress display, continue learning.
**Deliverable:** Students can navigate content they are entitled to access.

## Phase 5 — Video Infrastructure
DRM integration, upload workflow, authorization endpoint, secure player, watermarking, playback analytics, access denial handling.
**Deliverable:** Entitled student can play protected content; unauthorized student cannot obtain playback authorization.

## Phase 6 — Commerce Engine
Products, cart, cart validation, orders, order items, complete-course and individual sub-course purchasing, price snapshots, coupons, duplicate-purchase prevention.
**Deliverable:** Reliable checkout engine independent of any payment provider.

## Phase 7 — Pakistan Payments
Payment interface, Easypaisa/JazzCash/Card adapters, manual-payment workflow, webhook handling, server-side verification, reconciliation, failure handling, refund foundations.
**Critical Acceptance Flow:** Customer pays → Provider confirms → Server verifies → Payment PAID → Order PAID → Entitlement granted.

## Phase 8 — Quiz and Question System
Question bank, options, difficulty/tags, quiz builder, quiz player, scoring, attempt history, explanations.
**Deliverable:** Students can take quizzes and review performance.

## Phase 9 — Progress and Analytics
Watch position, lesson completion, course progress, quiz performance, student analytics, admin analytics, course completion.
**Deliverable:** Actionable progress and business dashboards.

## Phase 10 — Security Hardening
RLS audit, authorization audit, session/device controls, rate limiting, audit logs, suspicious-activity detection, payment/video security review, secret-management review.
**Deliverable:** Production security baseline.

## Phase 11 — Admin Operations
Student management, payment management, refund handling, manual access grants/revocation, coupon management, reports, audit logs, content management.
**Deliverable:** Complete admin control panel (course/commerce scope — not institute ERP).

## Phase 12 — Production Launch
Production environment, domain, HTTPS, monitoring, error tracking, backups, payment production credentials, DRM production configuration, email production configuration, legal pages, refund/privacy/terms policies.
**Deliverable:** Production MVP.
**Status note:** code-scaffolding for this phase is complete; acceptance against this phase's own criteria (live production credentials, active monitoring) is still pending — see `MEMORY.md`.

---

## Phase 13 — Live Classes & Doubt Resolution *(new)*

### Goal
Give students access to scheduled live tutoring sessions and a persistent way to ask topic-level questions.

### Tasks
- Live class scheduling (tied to a sub-course/topic).
- LiveKit/100ms integration, room creation, recording.
- Attendance capture.
- Recording ingestion into the existing DRM/entitlement video path.
- Doubt threads tied to a lesson/topic.
- Tutor response workflow.

### Deliverable
A tutor hosts a live class; a student attends or watches the DRM-protected recording later; a student asks a doubt and receives a tutor response archived against that lesson.

### Acceptance Criteria
- Only entitled students can join a live class or view its recording.
- Attendance and recordings are recorded server-side, not client-reported.
- Doubt threads are queryable per lesson for future students (moderated).

## Phase 14 — Gamification & Engagement *(new)*

### Goal
Increase completion and return-visit rates through points, badges, and streaks.

### Tasks
- `points_ledger`, `streaks`, `badges`, `user_badges`.
- Server-side award logic (Postgres function/trigger or Edge Function).
- Leaderboard (`pg_cron` recalculation).
- Celebration UI (first-earn animation only, respects reduce-motion).

### Deliverable
Completing lessons/quizzes visibly earns points and badges and appears on a leaderboard.

### Acceptance Criteria
- No client-side point/badge calculation is trusted.
- Gamification state never gates content access (see `RULES.md` §16).

## Phase 15 — Parent Connect *(new, flagged)*

### Goal
Let a student optionally share read-only progress with a parent/guardian.

### Tasks
- Parent account type, explicit invite/accept linking flow.
- Read-only progress feed for linked parents.
- WhatsApp/push notifications for major milestones (not payment or private message content).
- Link revocation.

### Deliverable
A parent receives a notification when a linked student completes a milestone (e.g. a practice test).

### Acceptance Criteria
- Links are explicit and auditable, never inferred.
- Parents cannot see payment details or doubt-thread content.

### Note
GRE's primary audience is adult university/grad-school applicants, not K-12 students under parental supervision. Validate real demand for this phase with actual users before investing heavily — see `MEMORY.md` Pending Decisions. Treat this phase as lower-priority relative to 13, 14, and 17 unless usage data says otherwise.

## Phase 16 — Mobile Application
*(previously Phase 13 — unchanged, resequenced)*

### Goal
Launch Flutter apps after web MVP (including new modules) validation.

### Tasks
Flutter architecture, authentication, course listing, My Courses, DRM player, progress sync, quizzes, live-class viewing, gamification surfaces, notifications, app store preparation.

## Phase 17 — Personalization & AI *(new)*

### Goal
Use performance history to guide what a student studies next, and give AI-assisted first-response doubt resolution.

### Tasks
- Adaptive assessment v2 groundwork (still rule-based, refined from Phase 8's basic scoring).
- "Recommended next lesson" logic, explainable on request.
- Claude API-powered doubt first-response with clear AI labeling and human escalation path.
- Career guidance: assessment → recommendation (graduate-program scoped).

### Deliverable
Two students with different performance histories are shown different "recommended next" content; an AI first-response doubt answer clearly offers escalation to a human tutor.

### Acceptance Criteria
- AI never grades or scores official quiz/practice-test attempts.
- Recommendation logic is inspectable/explainable, not a black box.

## Phase 18 — Localization, Scale & Polish *(new, merges former "Advanced Learning" future items)*

### Goal
Prepare for broader reach and larger scale.

### Tasks
- Urdu localization (Noto Nastaliq Urdu, i18n keys already in place per `RULES.md` §23).
- Mock GRE tests (timed, section-based, full score breakdown).
- Advanced reporting/statistics for admin.
- Accessibility pass, performance optimization, load testing.
- Community/referral/affiliate/certificate features — evaluate individually; do not build speculatively.

### Deliverable
The platform supports English and Urdu, handles target load without degradation, and passes a basic accessibility audit.

---

Anything from the master feature list not yet assigned to a phase belongs in `MEMORY.md`'s backlog, not folded into whichever phase is currently in progress.
