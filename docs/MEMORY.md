# MEMORY.md

# GRE Tutoring SaaS — Project Memory

## Project
GRE Tutoring SaaS Platform

## Current Objective
Build a secure online GRE tutoring and preparation platform primarily for Pakistani students and later international markets.

## Current Product Model
```text
GRE Course
↓
44 configurable Sub-courses
↓
Lessons
↓
Videos
↓
Quizzes
↓
Questions
```

The number 44 is data-driven and must not be hard-coded into business logic.

## Purchase Model
Two core purchase methods:
```text
Complete Course
Individual Sub-course
```

Access must be represented through entitlements.

## Recommended Technology

### Web
Next.js + TypeScript

### Styling
Tailwind CSS

### UI
shadcn/ui

### Backend
Supabase + PostgreSQL + Auth + RLS

### Validation
Zod

### Forms
React Hook Form

### Testing
Vitest + Playwright

### Mobile
Flutter later

### Video
Dedicated DRM provider

### Payments
Provider abstraction:
- Easypaisa
- JazzCash
- Card
- Manual

## Critical Architecture Decisions

### Decision 001 — PostgreSQL
Use PostgreSQL as the system of record.

### Decision 002 — Entitlements
Do not store access only as direct user/course fields.

Use:
```text
entitlements
```

### Decision 003 — Payment Abstraction
Application business logic must not directly depend on one payment provider.

### Decision 004 — Server-Side Payment Verification
Frontend redirects never grant access.

### Decision 005 — Price Snapshot
Historical order items store the price used at purchase time.

### Decision 006 — DRM
Protected video uses a dedicated DRM-capable provider.

### Decision 007 — Session Security
Do not use one-IP-per-user as the primary account-sharing control.

## Security Principles
- Authentication.
- RLS.
- Server-side authorization.
- Entitlement checks.
- Temporary video authorization.
- Dynamic watermarking where supported.
- Session controls.
- Device controls.
- Rate limiting.
- Audit logging.
- Secret protection.

## Current Phase
Phase 12 — Production Launch ✅ MVP Complete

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
- Production Launch: vercel.json, .env.example, /api/health endpoint, global error.tsx, custom not-found.tsx, legal pages (/privacy, /terms, /refund), production landing page.

## In Progress
Ready for production deployment. Awaiting real Supabase + Vercel credentials.

## Next Work
Manual steps required:
1. Create production Supabase project and run migrations.
2. Push repo to GitHub, connect to Vercel, set env vars from .env.example.
3. Add custom domain in Vercel dashboard.
4. Obtain JazzCash/Easypaisa merchant credentials.
5. Configure UptimeRobot to monitor /api/health.

## MVP Priorities
The implementation priority is:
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
Growth features
```

Do not prioritize feature count over reliability.

## Important Constraints
Primary market: Pakistan

Primary currency: PKR

Primary platform: Web

Secondary platform: Flutter mobile

## Pending Decisions
Before production:
- Final payment provider contracts.
- Final DRM provider.
- Final email provider.
- Analytics provider.
- Production hosting configuration.
- Refund policy.
- Privacy policy.
- Terms of service.
- Student support workflow.
- Exact device/session limits.
- Tax/fee treatment where applicable.

## Known Risks

### Payment Risk
Provider APIs, requirements, commercial terms, and approval processes may vary.

### Security Risk
No online system can guarantee zero piracy or zero screen recording.

### Account Sharing Risk
Device/session controls reduce abuse but may generate false positives.

### Content Risk
GRE curriculum and questions must be original, licensed, or otherwise legally authorized for use.

### Operations Risk
Manual payment reconciliation needs a clear admin workflow.

## AI Agent Rules

Do not:
- Remove authentication.
- Disable RLS.
- Remove entitlement checks.
- Expose secrets.
- Grant access from frontend-only payment confirmation.
- Expose permanent premium video URLs.
- Introduce unrelated frameworks.
- Change core architecture without documentation.
- Build future phases before the current phase is accepted.

## Memory Update Policy

Update this file after meaningful work.

Maintain:
- Current phase.
- Completed work.
- In-progress work.
- Known bugs.
- Important decisions.
- Pending decisions.

Keep it factual and concise.

## Last Updated
2026-09-07
