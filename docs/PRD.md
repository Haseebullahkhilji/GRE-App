# PRD.md

# GRE Tutoring SaaS Platform — Product Requirements Document

## 1. Product Overview

### Product Name
GRE Tutoring SaaS Platform

### Product Type
Online GRE preparation and tutoring platform focused initially on Pakistani students and expandable to international markets.

### Core Value Proposition
Provide affordable, structured, secure, measurable GRE preparation through professionally produced lessons, quizzes, practice questions, progress tracking, and flexible purchasing.

Students can:
- Purchase the complete GRE course.
- Purchase individual sub-courses.
- Watch protected video lessons.
- Complete quizzes and practice questions.
- Track learning progress.
- Review performance.
- Use the platform on web and later mobile.

## 2. Problem Statement

GRE preparation can be expensive, fragmented, and difficult to manage.

Students may struggle with:
- Expensive international preparation platforms.
- Lack of locally convenient payment methods.
- Unstructured preparation content.
- Having to buy a full course when they only need certain topics.
- Poor visibility into learning progress.
- Reliance on scattered videos and documents.
- Unauthorized sharing of paid video content.

The platform solves these problems through structured digital learning, flexible purchasing, secure content delivery, and measurable learning outcomes.

## 3. Target Audience

### Primary Audience
Pakistani students preparing for the GRE.

Typical characteristics:
- University students.
- Recent graduates.
- Master's applicants.
- PhD applicants.
- Scholarship applicants.
- Budget-conscious learners.
- Comfortable using web/mobile technology.

### Secondary Audience
International students who need GRE preparation.

Potential markets:
- Pakistan
- South Asia
- Middle East
- Africa
- International applicants to graduate programs

## 4. User Personas

### Persona 1 — Complete Course Student
Wants full GRE preparation.

Needs:
- All 44 sub-courses.
- Structured learning path.
- Practice and quizzes.
- Progress tracking.
- Full-course access.

Primary purchase: Complete Course.

### Persona 2 — Topic-Focused Student
Already understands some topics and only needs selected areas.

Needs:
- Individual sub-course purchases.
- Targeted preparation.
- Affordable topic-specific study.

Primary purchase: Individual sub-course.

### Persona 3 — Budget-Constrained Student
Cannot afford the complete course immediately.

Needs:
- Smaller purchases.
- Local payment methods.
- Coupons/promotions.
- Manual payment options.

### Persona 4 — Administrator
Manages:
- Students.
- Courses.
- Videos.
- Lessons.
- Questions.
- Pricing.
- Orders.
- Payments.
- Access.
- Reports.

## 5. Product Goals

### Primary Goals
1. Sell GRE preparation content online.
2. Support complete-course and individual sub-course purchasing.
3. Deliver premium videos securely.
4. Support Pakistani payment methods.
5. Track student learning progress.
6. Provide strong content management tools.
7. Reduce unauthorized account sharing.
8. Provide useful student and business analytics.

### Secondary Goals
- Mobile application.
- Mock GRE tests.
- Live classes.
- Certificates.
- AI tutoring.
- Personalized learning.
- Referral system.

## 6. MVP Scope

### Public Website
- Landing page.
- Course catalog.
- Course details.
- Pricing.
- FAQ.
- Contact.
- Login/register.

### Student Platform
- Authentication.
- Dashboard.
- My Courses.
- Course/sub-course view.
- Lesson navigation.
- Protected video playback.
- Progress tracking.
- Basic quizzes.
- Practice questions.
- Profile.

### Commerce
- Complete course purchase.
- Individual sub-course purchase.
- Cart.
- Coupon support.
- Payment initiation.
- Payment verification.
- Order history.
- Payment history.

### Payments
Architecture must support:
- Easypaisa.
- JazzCash.
- Card payments.
- Manual payment/cash verification.

Payment providers must be behind a common interface.

### Admin
- Admin authentication.
- Student management.
- Course management.
- Sub-course management.
- Lesson management.
- Video management.
- Question management.
- Quiz management.
- Pricing.
- Orders.
- Payment verification.
- Manual access grants.
- Audit logs.

### Security
- Protected routes.
- Server-side entitlement checks.
- DRM video delivery.
- Dynamic watermarking.
- Concurrent-session controls.
- Device/session tracking.
- Rate limiting.
- Audit logging.

## 7. Course Structure

```text
GRE Course
├── Sub-course 01
│   ├── Lesson 01
│   ├── Lesson 02
│   ├── Lesson 03
│   └── Quiz
├── Sub-course 02
│   ├── Lesson 01
│   ├── Lesson 02
│   └── Quiz
└── ...
```

The number 44 must be configurable in the database and must not be hard-coded into application logic.

## 8. Core Features

### 8.1 Authentication
- Register.
- Login.
- Logout.
- Password reset.
- Email verification.
- Profile management.
- Optional social login later.

### 8.2 Student Dashboard
Display:
- Purchased courses.
- Continue learning.
- Recently watched lesson.
- Overall progress.
- Quiz performance.
- Practice performance.
- Recommended next lesson.
- Study streak.
- Recent activity.

### 8.3 Course Catalog
Students can:
- Browse.
- Search.
- Filter.
- View details.
- See pricing.
- Add sub-courses to cart.
- Purchase the complete course.

### 8.4 Course Player
Support:
- DRM playback.
- Playback controls.
- Lesson navigation.
- Continue watching.
- Completion state.
- Subtitles where available.
- Playback speed where permitted.

Premium video must not be exposed as a permanent public URL.

### 8.5 Progress
Track:
- Course progress.
- Sub-course progress.
- Lesson completion.
- Watch percentage.
- Last position.
- Quiz scores.
- Practice scores.

### 8.6 Quizzes
Support:
- Multiple choice.
- Correct answer.
- Explanation.
- Difficulty.
- Topic.
- Score.
- Attempt history.

### 8.7 Question Bank
Each question can contain:
- Section.
- Topic.
- Difficulty.
- Question text.
- Options.
- Correct answer.
- Explanation.
- Tags.

### 8.8 Mock Tests
Future feature:
- Timed GRE-style tests.
- Section timing.
- Score calculation.
- Performance analysis.

## 9. Purchasing System

### Product Types
```text
COMPLETE_COURSE
SUB_COURSE
```

### Complete Course
Purchase grants access to all eligible active sub-courses.

### Individual Purchase
Purchase grants access only to the selected sub-course.

### Entitlement Model
All access must be represented by entitlements.

Entitlements may originate from:
- Purchase.
- Complete-course purchase.
- Individual sub-course purchase.
- Admin grant.
- Promotion.

## 10. Pricing

Each sub-course may have its own price. The complete course has its own bundle price.

Important rules:
- Calculate price on the server.
- Capture the final price in the order.
- Historical orders must not change after prices are updated.
- A complete-course purchase grants access to all currently eligible sub-courses.
- Duplicate purchases should be prevented unless upgrades are intentionally supported.

## 11. Cart

Support:
- Individual sub-courses.
- Complete course.
- Duplicate prevention.
- Coupon codes.
- Price validation.
- Discount validation.
- Final server-calculated total.

## 12. Payment System

### Digital
- Easypaisa.
- JazzCash.
- Card provider.

### Manual
- Bank transfer.
- Cash/OTC workflows.
- Admin-confirmed payments.

### Provider Abstraction
```text
PaymentGateway
├── EasypaisaGateway
├── JazzCashGateway
├── CardGateway
└── ManualPaymentGateway
```

The business domain must not depend directly on one gateway.

## 13. Payment States

```text
PENDING
INITIATED
PROCESSING
PAID
FAILED
CANCELLED
REFUNDED
PARTIALLY_REFUNDED
EXPIRED
```

A frontend success page must never grant course access by itself.

## 14. Access Control

Use an entitlement system.

Examples:
```text
COMPLETE_COURSE
SUB_COURSE
ADMIN_GRANT
PROMOTIONAL
```

Entitlements should support:
- Source.
- Source reference.
- Status.
- Grant date.
- Expiry.
- Revocation.
- Related order.

## 15. Video Security

Use a dedicated DRM provider.

Requirements:
- DRM-protected playback.
- Short-lived playback authorization.
- Provider-side/domain restrictions where supported.
- Dynamic watermarking.
- Server-side entitlement checks.
- Playback/session monitoring.
- No permanent premium video URLs.

Security goal: Make unauthorized extraction and account sharing difficult and traceable.

Do not promise that screen recording or piracy is impossible.

## 16. Device and Session Security

Do not depend on a one-IP rule.

Use:
- Active sessions.
- Device registration.
- Concurrent session limits.
- Suspicious-login detection.
- IP history.
- Device history.
- Session revocation.

The exact policy should be configurable.

## 17. Admin Dashboard

### Metrics
- Total students.
- Active students.
- Revenue.
- Orders.
- Successful payments.
- Failed payments.
- Most purchased sub-courses.
- Most watched lessons.
- Completion rates.

### Student Management
- Search.
- View profile.
- View purchases.
- View activity.
- View devices.
- Revoke sessions.
- Grant access.
- Revoke access.
- Suspend account.

### Content Management
- Create/edit sub-course.
- Manage lessons.
- Reorder lessons.
- Upload video.
- Create quiz.
- Create questions.
- Publish/unpublish.
- Set prices.

## 18. Notifications

MVP:
- Successful purchase email.
- Payment confirmation.
- Password reset.
- Manual-payment approval.
- Important course announcements.

Future:
- Push notifications.
- WhatsApp notifications.
- Study reminders.

## 19. Coupons

Support:
- Percentage discount.
- Fixed discount.
- Expiry.
- Maximum usage.
- Per-user limit.
- Product restrictions.
- Minimum cart value.

## 20. Refunds

Admin can:
- Request refund.
- Approve/reject.
- Record reason.
- Track status.
- Revoke entitlement when required.

Refunds must be tracked separately from order status.

## 21. Analytics

Track:
- Registration.
- Enrollment.
- Lesson views.
- Watch duration.
- Completion.
- Quiz attempts.
- Quiz scores.
- Purchase conversion.
- Cart abandonment.
- Payment failures.

Collect only necessary personal data.

## 22. Non-Functional Requirements

### Performance
- Fast initial load.
- Lazy loading.
- Optimized assets.
- Efficient queries.
- Suitable video CDN/DRM delivery.

### Security
- HTTPS.
- Strong authentication.
- Server-side authorization.
- RLS.
- Rate limiting.
- Audit logs.
- Input validation.
- Secure secret handling.

### Scalability
The data model should support:
```text
100
→ 1,000
→ 10,000
→ 100,000+
```
students without redesigning the core domain model.

## 23. Accessibility
- Keyboard navigation.
- Semantic HTML.
- Accessible labels.
- Good contrast.
- Visible focus states.
- Screen-reader-friendly controls.

## 24. Out of Scope for MVP
- AI tutor.
- Live classes.
- Native mobile apps.
- Affiliate marketplace.
- Complex subscription billing.
- Community/social network.
- Heavy gamification.

## 25. Success Metrics
- Registration conversion.
- Purchase conversion.
- Payment success rate.
- Course completion.
- Lesson completion.
- Quiz participation.
- Average watch time.
- Refund rate.
- Monthly revenue.
- Returning-student rate.

## 26. Definition of MVP Success

The MVP is complete when:
1. A student can register.
2. A student can browse the 44 sub-courses.
3. A student can purchase the complete course.
4. A student can purchase an individual sub-course.
5. Payment can be securely verified.
6. Correct entitlement is granted.
7. Authorized students can watch protected content.
8. Progress is stored.
9. Students can complete quizzes.
10. Admin can manage students, content, payments, and access.
11. Unauthorized users cannot access premium lessons.

## 27. Future Roadmap

### V1.1
- Mock tests.
- Better analytics.
- Coupons.
- Email automation.

### V1.2
- Flutter mobile application.
- Push notifications.
- Supported offline learning.

### V2
- AI tutor.
- AI-generated practice.
- Personalized plans.
- Live classes.
- Community.
- Referral system.
- Affiliate system.
- Certificates.
