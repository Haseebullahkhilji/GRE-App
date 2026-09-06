# RULES.md

# AI Coding Rules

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

These documents are the source of truth.

Do not invent major product requirements.

## 2. Scope Rule

When assigned a task:
- Implement only that task.
- Do not silently implement future phases.
- Do not redesign unrelated parts of the system.

## 3. Architecture Rule

Do not change:
- Framework.
- Database.
- Authentication.
- Entitlement system.
- Payment architecture.
- Video architecture.

without a documented reason.

If a change is necessary:
1. Explain the reason.
2. Identify affected files.
3. Assess dependencies.
4. Update documentation.

## 4. Technology Rules

Preferred:
```text
Next.js
TypeScript
Tailwind CSS
shadcn/ui
Supabase
PostgreSQL
Zod
React Hook Form
Vitest
Playwright
```

Avoid introducing new frameworks without a clear requirement.

## 5. Dependency Rules

Before adding a package:
1. Check whether the existing stack can solve the problem.
2. Avoid duplicate libraries.
3. Prefer maintained and well-supported packages.
4. Keep dependency count reasonable.
5. Document important new dependencies.

## 6. TypeScript Rules

- Avoid `any`.
- Prefer explicit types.
- Reuse domain types.
- Use discriminated unions where useful.
- Validate external data at boundaries.
- Keep shared types in the appropriate package/module.

## 7. Validation Rules

Validate:
- API input.
- Forms.
- Query parameters.
- Webhook payloads.
- External provider responses.

Prefer Zod for application-level validation.

## 8. Database Rules

- Use migrations.
- Add appropriate indexes.
- Add foreign keys where appropriate.
- Use constraints for important invariants.
- Enable and maintain RLS.
- Never rely only on frontend filtering for authorization.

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
```

Derive or verify them server-side.

## 10. Entitlement Rules

Premium access must always go through entitlement checks.

Never implement:
```text
if (buttonIsHidden) {
  userCannotAccessContent;
}
```

UI visibility is not authorization.

## 11. Payment Rules

The frontend must never declare a transaction paid.

Payment is considered successful only after server-side verification using the payment provider's trusted response/webhook flow.

Only then:
```text
Payment = PAID
↓
Order = PAID
↓
Entitlement = GRANTED
```

## 12. Pricing Rules

Never trust frontend-supplied:
- Unit price.
- Total.
- Discount.
- Coupon value.

Calculate totals on the server.

Historical order prices must be stored in order items.

## 13. Video Security Rules

Never expose:
- Permanent premium video URLs.
- DRM credentials.
- Private storage credentials.

Protected video access must use:
```text
Authentication
→ Entitlement
→ Authorization
→ Temporary playback authorization
```

Do not claim that DRM guarantees zero screen recording.

## 14. Session Security Rules

Do not implement "one IP equals one user."

Use:
- Sessions.
- Devices.
- Concurrent session policy.
- Security event detection.

IP should be supporting evidence, not the sole identity mechanism.

## 15. Secret Management

Never commit:
- `.env`
- API secrets
- private keys
- webhook secrets
- service-role keys

Only commit `.env.example`.

## 16. Error Handling

Every async operation must consider:
```text
loading
success
empty
error
```

Errors shown to users must be understandable.

Do not expose:
- Stack traces.
- SQL errors.
- Secret values.
- Provider credentials.

Log technical details only on the server and only when safe.

## 17. React Rules

Prefer:
- Small components.
- Feature-based structure.
- Reusable UI.

Avoid:
- Unnecessary `useEffect`.
- Giant components.
- Duplicated business logic.
- Global state when local/server state is enough.

## 18. UI Rules

Follow `DESIGN.md`.

Do not randomly change:
- Colors.
- Fonts.
- Spacing.
- Button styles.
- Radius.
- Interaction patterns.

## 19. Accessibility Rules

All new UI should have:
- Semantic HTML.
- Labels.
- Keyboard interaction.
- Visible focus.
- Appropriate ARIA attributes when required.
- Sufficient contrast.

## 20. Testing Rules

Important business logic must be tested.

Critical E2E flows:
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
Progress update
Admin access
Refund flow
```

## 21. Database Migration Rules

Never make undocumented production schema changes.

Every schema modification should have a version-controlled migration.

Destructive migrations require special care and explicit review.

## 22. Logging Rules

Log enough context to debug:
- Errors.
- Payment events.
- Security events.
- Admin operations.

Never log:
- Passwords.
- Tokens.
- Private API secrets.
- Full card details.

## 23. AI Boundary Rules

AI may:
- Implement features.
- Refactor code.
- Add tests.
- Improve documentation.
- Fix bugs.

AI must not independently:
- Remove authentication.
- Disable RLS.
- Remove entitlement checks.
- Expose secrets.
- Replace the payment provider.
- Replace DRM.
- Change pricing policy.
- Delete production data.
- Rewrite architecture without a documented reason.

## 24. Ambiguity Rule

When a requirement is ambiguous:
- Prefer the smallest safe implementation.
- Follow existing architecture.
- Do not invent major behavior.
- Record unresolved decisions in `MEMORY.md`.

## 25. File Ownership Rule

Keep responsibilities clear:
```text
UI → presentation
services → domain/API orchestration
lib → infrastructure helpers
validation → schemas
types → shared types
supabase → database/backend infrastructure
```

Do not place business logic in random utility files.

## 26. Definition of Done

A task is complete only when:
- Implementation works.
- Type checking passes.
- Linting passes.
- Relevant tests pass.
- Loading/error/empty states are handled.
- Security requirements are satisfied.
- No secrets are exposed.
- Relevant docs are updated.
- `MEMORY.md` reflects meaningful project-state changes.
