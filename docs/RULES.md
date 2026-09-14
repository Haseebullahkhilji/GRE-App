# RULES.md

# AI Coding Rules — GRE Tutoring SaaS (Byjus Module Merge)

This file governs any AI coding assistant working in this repo, and doubles as the team's coding standard. If a specific session instruction conflicts with something here, the session instruction wins *for that session* — update this file afterward if the change should stick.

## 1. Source of Truth

Before making major changes, read:

```text
docs/PRD.md
docs/SYSTEM_ARCHITECTURE.md
docs/RULES.md
docs/DESIGN.md
docs/PHASES.md
docs/MEMORY.md
```

Do not invent major product requirements.

## 2. Scope Rule

When assigned a task:
- Implement only that task.
- Do not silently implement future phases.
- Do not redesign unrelated parts of the system.
- Do not pull in Byjus's multi-tenant or institute-ERP concepts "while already in the file" — they are explicitly out of scope (see `SYSTEM_ARCHITECTURE.md` §0). Log any such urge in `MEMORY.md`'s backlog instead of acting on it.

## 3. Architecture Rule

Do not change:
- Framework (Next.js).
- Tenancy model (single-tenant — no `tenant_id`/multi-tenant RLS).
- Database (Supabase/PostgreSQL).
- Authentication.
- Entitlement system.
- Payment architecture.
- Video/DRM architecture.

without a documented reason.

If a change is necessary:
1. Explain the reason.
2. Identify affected files.
3. Assess dependencies.
4. Update documentation.

## 4. Technology Rules

Preferred stack — see the Approved Libraries table below. Avoid introducing new frameworks without a clear requirement, and never introduce a second UI framework, state manager, or backend for a "new" Byjus-derived module — new modules use the existing stack.

## 5. Dependency Rules

Before adding a package:
1. Check whether the existing stack can solve the problem.
2. Avoid duplicate libraries (e.g. don't add a second charting library, a second forms library, or a second video player).
3. Prefer maintained and well-supported packages.
4. Keep dependency count reasonable.
5. Document important new dependencies in the Approved Libraries table below with a one-line reason before using them anywhere in the codebase.

## 6. TypeScript Rules

- Avoid `any`.
- Prefer explicit types.
- Reuse domain types.
- Use discriminated unions where useful (e.g. payment states, doubt-thread status).
- Validate external data at boundaries.
- Keep shared types in the appropriate package/module.

## 7. Validation Rules

Validate:
- API input.
- Forms.
- Query parameters.
- Webhook payloads (payment providers, live-streaming provider callbacks).
- External provider responses (DRM, live-streaming, AI, notification providers).

Prefer Zod for application-level validation.

## 8. Database Rules

- Use migrations. Never hand-edit a live schema.
- Add appropriate indexes.
- Add foreign keys where appropriate.
- Use constraints for important invariants.
- Enable and maintain RLS on every table, scoped to `user_id` (not `tenant_id` — this remains a single-tenant product).
- Never rely only on frontend filtering for authorization.
- Never hard-delete records that might need recovery (orders, entitlements, payment history, doubt threads). Use `deleted_at` soft deletes where recovery plausibly matters.

## 9. Authorization Rules

Never trust client-supplied:
```text
user_id
role
is_admin
price
discount
total
entitlement
payment_status
points / badge eligibility
leaderboard rank
```

Derive or verify them server-side. Gamification state (points, badges, streaks, leaderboard position) is exactly as untrustworthy from the client as price or entitlement — always recompute server-side.

## 10. Entitlement Rules

Premium access must always go through entitlement checks.

Never implement:
```text
if (buttonIsHidden) {
  userCannotAccessContent;
}
```

UI visibility is not authorization. This applies equally to new modules — a locked live-class replay or a "premium" doubt thread must be enforced server-side, not hidden client-side.

## 11. Payment Rules

The frontend must never declare a transaction paid. Payment is successful only after server-side verification via the payment provider's trusted response/webhook flow.

```text
Payment = PAID → Order = PAID → Entitlement = GRANTED
```

Payment webhooks must be idempotent — re-delivering the same event must never double-charge, double-credit, or double-grant an entitlement.

## 12. Pricing Rules

Never trust frontend-supplied unit price, total, discount, or coupon value. Calculate totals on the server. Historical order prices must be stored in order items.

## 13. Video & Live-Class Security Rules

Never expose:
- Permanent premium video URLs (regular lessons or archived live-class recordings).
- DRM credentials.
- Live-streaming provider credentials.
- Private storage credentials.

Protected video access must use:
```text
Authentication → Entitlement → Authorization → Temporary playback authorization
```

Do not claim DRM or live-class recording guarantees zero screen recording or zero piracy.

## 14. Session Security Rules

Do not implement "one IP equals one user." Use sessions, devices, a concurrent-session policy, and security-event detection. IP is supporting evidence, not the sole identity mechanism.

## 15. AI Feature Rules (new — doubt resolution & personalization)

- AI-generated doubt responses must be clearly labeled as AI-generated, with a visible, low-friction path to escalate to a human tutor.
- Never let an AI response silently replace a tutor for graded or disputed answers — quiz/exam scoring logic stays deterministic and server-side, never delegated to the AI model.
- Log AI doubt-resolution requests/responses for quality review; never log secrets or payment data in the same pipeline.
- Personalized "recommended next lesson" logic must be explainable in plain terms on request — no undocumented black-box ranking that can't be described to a support agent.

## 16. Gamification Rules (new)

- Points, badges, and leaderboard state are cosmetic/motivational only — never a gate on content access.
- All point/badge/streak calculations happen server-side (Edge Function or Postgres function/trigger), never trusted from the client.
- Leaderboard recalculation runs on a schedule (`pg_cron`), not on every page load.

## 17. Parent Connect Rules (new)

- A parent–student link is created only through an explicit, auditable action (invite + accept, or admin-verified request) — never inferred.
- Parent access is strictly read-only progress data. Parents never see payment details, private messages, or doubt-thread content beyond what the student has consented to share.
- A student (or parent, per policy) can revoke the link at any time; revocation takes effect immediately.

## 18. Secret Management

Never commit `.env`, API secrets, private keys, webhook secrets, or service-role keys. Only commit `.env.example`.

## 19. Error Handling

Every async operation must consider: `loading`, `success`, `empty`, `error`.

Use a consistent response shape for API/route handlers: `{ data, error }`.

Errors shown to users must be understandable. Never expose stack traces, SQL errors, secret values, or provider credentials to the client. Log technical details only on the server.

Mobile/offline network calls (once Phase 16 begins) retry with backoff and queue writes when offline — a student's quiz submission or lesson-progress ping is never silently dropped.

## 20. React Rules

Prefer small components, feature-based structure, reusable UI. Avoid unnecessary `useEffect`, giant components, duplicated business logic, and global state when local/server state is enough.

## 21. UI Rules

Follow `DESIGN.md`. Do not randomly change colors, fonts, spacing, button styles, radius, or interaction patterns. Respect the dual-register split: student-facing screens use the warmer/gamified register, admin/tutor-facing screens use the dense/efficient register — do not mix the two within one surface.

## 22. Accessibility Rules

All new UI should have semantic HTML, labels, keyboard interaction, visible focus, appropriate ARIA attributes, and sufficient contrast. Any color-coded status (correct/incorrect, paid/unpaid, present/absent) must also carry a text or icon indicator — never color alone.

## 23. Internationalization Rules (new)

Add i18n keys for all new user-facing strings from day one, even while only English ships. Urdu (Noto Nastaliq Urdu) support lands in Phase 18 — new copy written before then must still be key-based, not hardcoded, so that phase doesn't require a retrofit.

## 24. Testing Rules

Important business logic must be tested. Critical E2E flows:

```text
Registration
Login
Course browsing
Checkout
Payment confirmation
Entitlement creation
Protected content access
Unauthorized content rejection
Quiz attempt
Adaptive assessment difficulty adjustment
Progress update
Live class scheduling and attendance
Doubt thread creation and AI/human response
Gamification point/badge award
Parent-link creation, revocation, and read-only access
Admin access
Refund flow
```

## 25. Database Migration Rules

Never make undocumented production schema changes. Every schema modification has a version-controlled migration. Destructive migrations require explicit review.

## 26. Logging Rules

Log enough context to debug: errors, payment events, security events, AI doubt-resolution events, admin operations. Never log passwords, tokens, private API secrets, or full card details.

## 27. Approved Libraries

| Area | Library | Notes |
|---|---|---|
| Web framework | Next.js + TypeScript | |
| Styling | Tailwind CSS + shadcn/ui | |
| Forms/validation | React Hook Form + Zod | |
| Backend | Supabase (Postgres, Auth, RLS, Storage, Edge Functions) | |
| Testing | Vitest + Playwright | |
| Video (protected lessons) | Dedicated DRM provider | Unchanged from original architecture |
| Live classes | LiveKit or 100ms | Pick one and stick with it — don't mix providers per feature |
| Notifications | WhatsApp Business API, Web/Firebase Push, existing email provider | New |
| AI | Claude API | New — doubt resolution, personalization |
| Charts (admin dashboards) | Recharts | New |
| Analytics | Existing provider; PostHog (self-hosted) optional | New |
| Recurring jobs | `pg_cron` | New |
| Rate limiting | Redis-compatible (e.g. Upstash) | As needed |
| Mobile (Phase 16+) | Flutter | Unchanged |

Adding anything not on this list requires a one-line justification added here before it's used anywhere else in the codebase.

## 28. AI Boundary Rules

AI may:
- Implement features within the current phase's scope.
- Refactor code, add tests, improve documentation.
- Fix bugs.

AI must not independently:
- Remove authentication.
- Disable RLS.
- Remove entitlement checks.
- Expose secrets.
- Replace the payment provider, DRM provider, or live-streaming provider.
- Change pricing policy.
- Delete production data.
- Rewrite architecture without a documented reason.
- Introduce multi-tenancy or any institute-ERP module.
- Let gamification, Parent Connect, or AI features bypass or duplicate an entitlement check.
- Deploy to production.

**Must ask first (session-level, before proceeding):**
- Deleting or altering an already-applied migration.
- Changing an RLS policy.
- Adding a new paid third-party service (live-streaming vendor, notification provider, AI vendor beyond the agreed Claude API usage).
- Changing fee/payment calculation logic.

When it's unclear whether something is in-scope for the current phase, default to asking rather than guessing.

## 29. Ambiguity Rule

When a requirement is ambiguous:
- Prefer the smallest safe implementation.
- Follow existing architecture.
- Do not invent major behavior.
- Record unresolved decisions in `MEMORY.md`.

## 30. File Ownership Rule

```text
UI          → presentation
services    → domain/API orchestration
lib         → infrastructure helpers
validation  → schemas
types       → shared types
supabase    → database/backend infrastructure
```

Do not place business logic in random utility files.

## 31. Definition of Done

A task is complete only when:
- Implementation works.
- Type checking passes.
- Linting passes.
- Relevant tests pass.
- Loading/error/empty states are handled.
- Security requirements are satisfied (entitlement, RLS, secret handling).
- No secrets are exposed.
- Relevant docs are updated.
- `MEMORY.md` reflects meaningful project-state changes.
