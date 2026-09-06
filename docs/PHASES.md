# PHASES.md

# GRE Tutoring SaaS — Development Phases

## Phase 0 — Product Foundation

### Goal
Establish the repository and documentation.

### Tasks
- Create repository.
- Create monorepo structure.
- Create documentation.
- Configure TypeScript.
- Configure linting.
- Configure formatting.
- Configure environment variables.
- Configure CI.

### Deliverable
Clean development environment.

### Acceptance Criteria
- Install works.
- Dev server works.
- Type checking works.
- Linting works.
- Docs exist.

## Phase 1 — Database Foundation

### Goal
Create the complete core database model.

### Tasks
Create:
- Profiles.
- Roles.
- Courses.
- Sub-courses.
- Lessons.
- Videos.
- Questions.
- Quizzes.
- Progress.
- Products.
- Cart.
- Orders.
- Payments.
- Entitlements.
- Coupons.
- Sessions.
- Devices.
- Audit logs.

### Deliverable
Version-controlled migrations with RLS.

### Acceptance Criteria
- Relationships work.
- Constraints exist.
- Important indexes exist.
- RLS policies work.
- Seed data can be loaded.

## Phase 2 — Authentication

### Goal
Secure user authentication.

### Tasks
- Registration.
- Login.
- Logout.
- Password reset.
- Email verification.
- Profile setup.
- Protected routes.
- Admin authentication/authorization.

### Deliverable
Working authentication and role-aware access.

## Phase 3 — Course CMS

### Goal
Enable admins to build the GRE curriculum.

### Tasks
- Create course.
- Create sub-course.
- Create/edit lessons.
- Reorder lessons.
- Publish/unpublish.
- Course metadata.
- Pricing.
- Video references.
- Quiz references.

### Deliverable
Admin can manage all 44 sub-courses without database edits.

## Phase 4 — Student Learning Experience

### Goal
Build the student-facing platform.

### Tasks
- Student dashboard.
- Course catalog.
- My Courses.
- Course detail.
- Lesson navigation.
- Progress display.
- Continue learning.

### Deliverable
Students can navigate content they are entitled to access.

## Phase 5 — Video Infrastructure

### Goal
Secure premium video delivery.

### Tasks
- Integrate DRM provider.
- Video upload workflow.
- Provider asset mapping.
- Authorization endpoint.
- Secure player.
- Watermarking.
- Playback analytics.
- Access denial handling.

### Deliverable
Entitled student can play protected content.

### Security Acceptance
Unauthorized student cannot obtain playback authorization.

## Phase 6 — Commerce Engine

### Goal
Implement purchases.

### Tasks
- Products.
- Cart.
- Cart validation.
- Orders.
- Order items.
- Complete-course purchasing.
- Individual sub-course purchasing.
- Price snapshots.
- Coupons.
- Duplicate purchase prevention.

### Deliverable
Reliable checkout engine independent of any payment provider.

## Phase 7 — Pakistan Payments

### Goal
Enable local payment processing.

### Tasks
- Payment interface.
- Easypaisa adapter.
- JazzCash adapter.
- Card adapter.
- Manual-payment workflow.
- Webhook/callback handling.
- Server-side verification.
- Reconciliation.
- Failure handling.
- Refund foundations.

### Critical Acceptance Flow
```text
Customer pays
↓
Provider confirms
↓
Server verifies
↓
Payment PAID
↓
Order PAID
↓
Entitlement granted
```

## Phase 8 — Quiz and Question System

### Goal
Build measurable practice.

### Tasks
- Question bank.
- Question options.
- Difficulty/tags.
- Quiz builder.
- Quiz player.
- Scoring.
- Attempt history.
- Explanations.

### Deliverable
Students can take quizzes and review performance.

## Phase 9 — Progress and Analytics

### Goal
Track learning and business performance.

### Tasks
- Watch position.
- Lesson completion.
- Course progress.
- Quiz performance.
- Student analytics.
- Admin analytics.
- Course completion.

### Deliverable
Actionable progress and business dashboards.

## Phase 10 — Security Hardening

### Goal
Prepare for production traffic.

### Tasks
- RLS audit.
- Authorization audit.
- Session controls.
- Device controls.
- Rate limiting.
- Audit logs.
- Suspicious activity detection.
- Payment security review.
- Video authorization review.
- Secret-management review.

### Deliverable
Production security baseline.

## Phase 11 — Admin Operations

### Goal
Allow the business to operate without direct database access.

### Tasks
- Student management.
- Payment management.
- Refund handling.
- Manual access grants.
- Access revocation.
- Coupon management.
- Reports.
- Audit logs.
- Content management.

### Deliverable
Complete admin control panel.

## Phase 12 — Production Launch

### Tasks
- Production environment.
- Domain.
- HTTPS.
- Monitoring.
- Error tracking.
- Backups.
- Payment production credentials.
- DRM production configuration.
- Email production configuration.
- Legal pages.
- Refund policy.
- Privacy policy.
- Terms of service.

### Deliverable
Production MVP.

## Phase 13 — Mobile Application

### Goal
Launch Flutter apps after web MVP validation.

### Tasks
- Flutter architecture.
- Authentication.
- Course listing.
- My Courses.
- DRM player.
- Progress synchronization.
- Quizzes.
- Notifications.
- App store preparation.

## Phase 14 — Advanced Learning

Future:
- Mock GRE tests.
- AI tutor.
- AI-generated practice.
- Personalized study plans.
- Live tutoring.
- Community.
- Referrals.
- Affiliates.
- Certificates.

## Phase Rules

Do not start a future phase because a feature "would be nice to have."

Each phase must:
1. Have a defined goal.
2. Have explicit acceptance criteria.
3. Be tested.
4. Leave the repository in a working state.
5. Update `MEMORY.md`.
