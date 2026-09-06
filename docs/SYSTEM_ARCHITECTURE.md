# SYSTEM_ARCHITECTURE.md

# GRE Tutoring SaaS — System Architecture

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

## 2. Recommended Stack

### Web
- Next.js
- TypeScript

### Styling
- Tailwind CSS

### UI
- shadcn/ui

### Backend
- Supabase
  - PostgreSQL
  - Supabase Auth
  - Row Level Security
  - Edge Functions where appropriate
  - Storage for non-sensitive assets

### Validation
- Zod

### Forms
- React Hook Form

### Server/Data State
Use a lightweight server-state/data-fetching layer only where needed. Do not introduce a large global state system by default.

### Rate Limiting / Temporary Security State
Redis-compatible service such as Upstash may be introduced when needed.

### Video
Dedicated DRM provider such as VdoCipher or another provider that satisfies web/mobile requirements.

### Testing
- Vitest
- Playwright

### Mobile
Flutter, introduced after web MVP validation.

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
   ├───────────────┬────────────────┬────────────────┐
   ▼               ▼                ▼                ▼
Auth          Business Logic    Video Auth       Payments
   │               │                │                │
   ▼               ▼                ▼                ▼
Supabase       PostgreSQL       DRM Provider     Gateways
Auth              │
                  ├── Courses
                  ├── Lessons
                  ├── Entitlements
                  ├── Orders
                  ├── Progress
                  ├── Quizzes
                  └── Audit Logs
```

## 4. Domain Modules

Core modules:
- Authentication.
- Users.
- Roles.
- Courses.
- Sub-courses.
- Lessons.
- Videos.
- Questions.
- Quizzes.
- Progress.
- Commerce.
- Orders.
- Payments.
- Entitlements.
- Coupons.
- Notifications.
- Security.
- Sessions.
- Devices.
- Analytics.
- Administration.
- Audit logs.

## 5. Database Tables

Core tables:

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

## 6. Relationships

```text
Course
  │
  └── SubCourse
       │
       ├── Lessons
       │    └── Videos
       │
       └── Quizzes
            └── Questions

User
  ├── Orders
  ├── Payments
  ├── Entitlements
  ├── Progress
  ├── Sessions
  ├── Devices
  └── Quiz Attempts
```

## 7. Entitlement Architecture

Recommended shape:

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

Possible types:
```text
COMPLETE_COURSE
SUB_COURSE
ADMIN_GRANT
PROMOTIONAL
```

The application should check entitlements when protected resources are accessed.

## 8. Order Architecture

### orders
```text
id
user_id
currency
subtotal
discount
total
status
created_at
updated_at
```

### order_items
```text
id
order_id
product_id
sub_course_id
quantity
unit_price
discount
final_price
metadata
```

Order items store the historical price snapshot.

## 9. Payment Architecture

Define an internal interface:

```ts
interface PaymentGateway {
  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;
  verifyPayment(input: VerifyPaymentInput): Promise<VerifyPaymentResult>;
  refundPayment(input: RefundPaymentInput): Promise<RefundPaymentResult>;
  handleWebhook(input: WebhookInput): Promise<WebhookResult>;
}
```

Implement:
```text
EasypaisaGateway
JazzCashGateway
CardGateway
ManualPaymentGateway
```

The domain layer should depend on the interface, not on specific providers.

## 10. Payment Flow

```text
Student
  ↓
Cart
  ↓
Checkout
  ↓
Server validates cart
  ↓
Order CREATED
  ↓
Payment CREATED
  ↓
Gateway
  ↓
Customer pays
  ↓
Gateway callback/webhook
  ↓
Server verifies transaction
  ↓
Payment = PAID
  ↓
Order = PAID
  ↓
Entitlement created
  ↓
Student receives access
```

The frontend must never grant entitlement based solely on a client redirect.

## 11. Video Access Flow

```text
Student opens lesson
        ↓
Authenticate
        ↓
Load lesson
        ↓
Check entitlement
        ↓
Check account/session policy
        ↓
Generate temporary playback authorization
        ↓
DRM Provider
        ↓
Secure player
        ↓
Playback
```

Do not expose permanent premium video URLs.

## 12. Access Decision

Conceptually:

```text
canAccessLesson(user, lesson)

1. Authenticated?
2. Lesson exists?
3. Which sub-course owns it?
4. Active entitlement?
5. Entitlement revoked?
6. Entitlement expired?
7. Account suspended?
8. Session/device allowed?
9. Return authorization.
```

## 13. Security Architecture

Use:
- HTTPS.
- Supabase Auth.
- PostgreSQL RLS.
- Server-side authorization.
- Short-lived video authorization.
- Secure cookies where applicable.
- CSRF protection where applicable.
- Rate limiting.
- Audit logging.
- Input validation.
- Secure environment variables.

Never expose:
- Service-role keys.
- Payment secrets.
- DRM secrets.
- Webhook signing secrets.
- Private API credentials.

## 14. RLS

Students may read only their own sensitive records.

Examples:
- Own orders.
- Own payments.
- Own progress.
- Own entitlements.
- Own quiz attempts.
- Own sessions/devices where applicable.

Never trust client-supplied role or ownership values.

## 15. Recommended Repository Structure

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
│   │   │   ├── progress/
│   │   │   ├── checkout/
│   │   │   ├── payments/
│   │   │   ├── security/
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

## 16. Service Organization

Examples:
```text
authService
courseService
lessonService
quizService
progressService
checkoutService
paymentService
entitlementService
videoService
notificationService
securityService
adminService
```

Keep business logic out of UI components.

## 17. Session Security

Recommended fields:
```text
user_id
session_id
device_id
ip_address
user_agent
created_at
last_seen_at
revoked_at
```

Policies should be configurable, for example:
```text
MAX_CONCURRENT_SESSIONS = 1
MAX_REGISTERED_DEVICES = 2
```

Do not use IP as the primary device identity.

## 18. Audit Logs

Record security-sensitive actions:
```text
USER_LOGIN
USER_LOGOUT
ACCESS_GRANTED
ACCESS_REVOKED
PAYMENT_CREATED
PAYMENT_CONFIRMED
REFUND_CREATED
ADMIN_LOGIN
VIDEO_AUTHORIZED
SESSION_REVOKED
PASSWORD_CHANGED
```

Never log passwords, access tokens, or private payment credentials.

## 19. Deployment

```text
Web
 ↓
Vercel or equivalent

Authentication + Database
 ↓
Supabase

Video
 ↓
DRM Provider

Payments
 ↓
Payment Providers

Monitoring
 ↓
Error tracking + analytics
```

## 20. Architecture Rules

- Keep domains separated.
- Prefer explicit interfaces.
- Keep security checks close to protected operations.
- Use migrations for database changes.
- Keep provider-specific code inside adapters.
- Make business logic testable without the UI.
- Keep external integrations replaceable.
