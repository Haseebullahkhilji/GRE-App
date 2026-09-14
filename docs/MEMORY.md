# MEMORY.md

# GRE Tutoring SaaS — Project Memory

## Project
GRE Tutoring SaaS Platform

## Current Objective
Build a secure online GRE tutoring and preparation platform primarily for Pakistani students and later international markets — now extended with Byjus-style engagement, live-class, and personalization modules, on GRE's own single-tenant architecture.

## Current Product Model
```text
GRE Course
↓
44 configurable Sub-courses
↓
Lessons
↓
Videos / Quizzes / Questions
↓
(new) Live Classes, Doubt Threads, Gamification, Personalization, Parent Connect
```

The number 44 is data-driven and must not be hard-coded into business logic.

## Purchase Model
Unchanged: `Complete Course` and `Individual Sub-course`, represented through entitlements.

## Technology (unchanged core + new additions)

### Core (unchanged)
Next.js + TypeScript, Tailwind CSS, shadcn/ui, Supabase (Postgres, Auth, RLS), Zod, React Hook Form, Vitest + Playwright, Flutter (mobile, later), dedicated DRM video provider, payment provider abstraction (Easypaisa/JazzCash/Card/Manual).

### New (from Byjus module merge)
LiveKit or 100ms (live classes), WhatsApp Business API + push (Parent Connect, reminders), Claude API (AI doubt resolution, personalization), `pg_cron` (leaderboard/streak jobs), Recharts (admin charts), PostHog or existing analytics provider.

## Critical Architecture Decisions

### Decision 001 — PostgreSQL
Use PostgreSQL as the system of record.

### Decision 002 — Entitlements
Access is never stored only as direct user/course fields — always through `entitlements`.

### Decision 003 — Payment Abstraction
Business logic must not directly depend on one payment provider.

### Decision 004 — Server-Side Payment Verification
Frontend redirects never grant access.

### Decision 005 — Price Snapshot
Historical order items store the price used at purchase time.

### Decision 006 — DRM
Protected video uses a dedicated DRM-capable provider (kept, not downgraded to signed-URL-only, despite Byjus using the lighter-weight pattern).

### Decision 007 — Session Security
Do not use one-IP-per-user as the primary account-sharing control.

### Decision 008 — Design/Module Merge with Byjus Platform *(new)*
GRE keeps its own product identity, single-tenant model, and Next.js/Supabase architecture. Byjus Platform's **design system structure** (dual-register philosophy, typography, spacing, component patterns, motion, page inventory) and **feature module set** (gamification, live classes, doubt resolution, adaptive assessment, parent connect, personalization/AI, career guidance) are adopted. Byjus's **color palette** is explicitly not adopted — GRE keeps its own navy/blue academic palette, remapped onto Byjus's token naming convention. Byjus's **multi-tenancy model and institute-ERP module** (admissions, fees, library, staff/SIS) are explicitly excluded — they don't fit GRE's direct-to-student business model. Decided during the DESIGN/PHASES/RULES/SYSTEM_ARCHITECTURE merge.

## Security Principles (unchanged, applies to new modules too)
Authentication, RLS, server-side authorization, entitlement checks, temporary video authorization, dynamic watermarking where supported, session controls, device controls, rate limiting, audit logging, secret protection. Gamification, Parent Connect, and AI features must never become an alternate path to content access.

## Current Phase
Phase 12 — Production Launch: **code-complete, ops-verification pending.** (Distinguishing this from "MVP fully accepted" — see Known Risks. Production credentials, live monitoring, and DRM/payment production configuration are not yet confirmed live.)

New phases 13–18 (Live Classes & Doubt Resolution, Gamification, Parent Connect, Mobile, Personalization & AI, Localization/Scale/Polish) are scoped in `PHASES.md` but not started.

## Completed
- Product concept, specifications, architecture, rules, phases, design system, memory structure.
- Repository setup (Turborepo + npm workspaces), Next.js + Supabase initialized, CI/CD.
- Database foundation: 30+ table PostgreSQL schema, RLS, seed data.
- Supabase SSR Auth, Registration/Login/Password Reset UI, Edge Middleware, profile trigger.
- Course CMS Admin Panel: Courses, Sub-courses, Lessons CRUD.
- Student learning flows: curriculum routing, studentService, lesson/course pages, progress Server Actions.
- Commerce engine: Products, Cart, Checkout with entitlement gating.
- Quiz Admin CMS: quiz/question creation with correct-answer management.
- Student Quiz Player: secure server-side grading, result review page.
- Analytics: analyticsService, Admin business dashboard, Student progress dashboard.
- Video Infrastructure: Admin Video CMS, secure /api/video/auth endpoint, SecureVideoPlayer component.
- Pakistan Payments: multi-provider checkout gateway, server-side webhook reconciliation, Admin Payment Management.
- Security Hardening: RLS hardening migration, IP rate limiting, session/device tracking, Audit Log UI, HTTP security headers.
- Admin Operations: Student directory + drill-down profiles, Manual Access Grant/Revoke, Coupon management.
- Production Launch scaffolding: vercel.json, .env.example, /api/health endpoint, global error.tsx, custom not-found.tsx, legal pages (/privacy, /terms, /refund), production landing page.
- **Byjus module merge:** `SYSTEM_ARCHITECTURE.md`, `RULES.md`, `PHASES.md`, `DESIGN.md` updated to fold in Byjus's design system and new feature modules (see Decision 008).

## In Progress
Ready for production deployment. Awaiting real Supabase + Vercel credentials. New Phase 13 (Live Classes & Doubt Resolution) is next in sequence once Phase 12 ops items close.

## Next Work
Manual steps required:
1. Create production Supabase project and run migrations.
2. Push repo to GitHub, connect to Vercel, set env vars from .env.example.
3. Add custom domain in Vercel dashboard.
4. Obtain JazzCash/Easypaisa merchant credentials.
5. Configure UptimeRobot to monitor /api/health.
6. Pick a live-streaming vendor (LiveKit vs. 100ms) before starting Phase 13.
7. Confirm final Poppins vs. an alternate heading font with a quick visual check against the navy/blue palette.

## MVP Priorities
```text
Security
↓
Correct access control
↓
Correct payment verification
↓
Reliable learning experience
↓
Progress
↓
Analytics
↓
Growth features (gamification, live classes, personalization, parent connect)
```

Do not prioritize feature count over reliability.

## Important Constraints
Primary market: Pakistan. Primary currency: PKR. Primary platform: Web. Secondary platform: Flutter mobile. Tenancy: single-tenant (unchanged by the Byjus merge).

## Pending Decisions
Before production / before starting new phases:
- Final payment provider contracts.
- Final DRM provider.
- Final email provider.
- Analytics provider (existing vs. PostHog).
- Production hosting configuration.
- Refund policy, privacy policy, terms of service.
- Student support workflow.
- Exact device/session limits.
- Tax/fee treatment where applicable.
- Live-streaming vendor: LiveKit vs. 100ms.
- **Parent Connect product-market fit:** GRE's audience is adult grad-school applicants, not K-12 students — validate real demand before investing heavily in Phase 15 (see `PHASES.md` Phase 15 note).
- Content review/versioning workflow for the question bank (originality/licensing review states — not yet in the `questions` table).
- Admin role granularity (single "Admin" role today; content vs. payments vs. tutor-moderation duties aren't split).

## Known Risks

### Payment Risk
Provider APIs, requirements, commercial terms, and approval processes may vary.

### Security Risk
No online system can guarantee zero piracy or zero screen recording — this now also applies to live-class recordings, not just on-demand lessons.

### Account Sharing Risk
Device/session controls reduce abuse but may generate false positives.

### Content Risk
GRE curriculum and questions must be original, licensed, or otherwise legally authorized for use. No formal review workflow exists yet (see Pending Decisions).

### Operations Risk
Manual payment reconciliation needs a clear admin workflow.

### New Module Fit Risk
Gamification and live classes are well-understood wins for engagement; Parent Connect's fit for an adult-applicant product is unvalidated and should not be over-invested in before real usage signal.

## AI Agent Rules
See `RULES.md` §28 (AI Boundary Rules) for the current, authoritative list — kept there rather than duplicated here to avoid drift between the two files.

## Memory Update Policy
Update this file after meaningful work. Maintain: current phase, completed work, in-progress work, known bugs, important decisions, pending decisions. Keep it factual and concise.

## Last Updated
2026-09-08
