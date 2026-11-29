# AGENTS.md

## Repo state (read first)
- Docs-only repo: `docs/` is the approved v2 baseline. `web/`, `api/`, `.opencode/` contain only `.gitkeep` files — no `package.json`, lockfile, CI, tests, lint/format/typecheck config, or runnable commands. Do not invent commands or claim checks passed.
- No `.gitignore` or `.gitattributes` exists (`core.autocrlf=true`), and no package manager or Node version is pinned. Scaffolding is task T-002; ask before choosing tooling, adding dependencies, or creating config.
- The empty directories encode the intended layout — put new files where they belong: `web/src/{app,components/ui,lib}`, `web/public`, `api/src/{api,application,infrastructure/{mongodb,sslcommerz,email},modules/<module>,platform/{config,logging}}`. Note `api/src/platform/` is cross-cutting config/logging while `api/src/modules/platform/` is a domain module.
- `.agents/skills/frontend-design/` is a vendored skill pinned by hash in `skills-lock.json`; do not hand-edit it.

## Source of truth
- `docs/architecture/ADR/README.md` is the accepted-decision register and supersedes older v1 proposals. `ADR-0001-modular-monolith.md` has a stale filename: it approves separate client/server deployments.
- Read only the docs relevant to the task: behavior (`requirements/SRS.md`, `USE_CASES.md`, `ACCEPTANCE_CRITERIA.md`, `REQUIREMENT_TRACEABILITY.md`, `domain/BUSINESS_RULES.md`, `DOMAIN_MODEL.md`); structure (`architecture/SYSTEM_ARCHITECTURE.md`, relevant ADRs); HTTP (`api/API_DESIGN.md`, `api/openapi.yaml`); Mongo/transactions (`database/*`); UI (`design/SCREEN_SPECIFICATIONS.md`, `USER_FLOWS.md`); scope/tests (`product/PRODUCT_DISCOVERY.md`, `planning/*`). Cite IDs and paths instead of copying or reinterpreting their details.
- Never edit `docs/` to match code; docs are the approved baseline. Open/deferred inputs (`AMB-*`, `DAMB-001`, `PLAN-D-01..12`, missing `TEST_STRATEGY.md`) need an owner/decision before encoding behavior; see M0 in `docs/planning/MILESTONES.md`.

## Boundaries
- Preserve two Vercel deployables: Next.js `web/` and TypeScript `api/`. `/api/v1` is the API surface; Better Auth owns `/api/auth/*`. Shared Zod contracts are specified but no shared package exists yet.
- Server layering is mandatory: handler → one application service → domain module → repository/adapter (`API_DESIGN.md` §9). Modules: `identity`, `catalog`, `availability`, `booking`, `payment`, `notification`, `admin`, `platform`. Domain modules import no UI or provider SDKs; MongoDB access stays in repositories.
- Authentication and roles are server-owned: derive `userId` and role from the session, never the request; enforce the permission matrix server-side (`SRS.md` PERM table plus `API_DESIGN.md` §4.3); reject client-supplied `role`, `status`, `capacity`, `confirmedCount`, or `bookingReference`. A passenger cannot read another passenger's booking.

## Correctness and MVP guardrails
- MongoDB is the source of truth for seat availability: `trains.confirmedCount` is the only counter and remaining seats are derived. Availability reads are advisory, never cached or reserved. Increment `confirmedCount` only inside the payment-success transaction and only while `confirmedCount + quantity <= capacity`; follow `database/TRANSACTION_STRATEGY.md`.
- Money is always integer minor units: `{ amountMinor, currency: "BDT" }`. Never use floats; display formatting is deferred (AMB-012).
- Protect booking consistency and payment idempotency with the documented keys/indexes: `Idempotency-Key` (UUIDv4) is required on `POST /bookings`; same key + same body replays the original `201` with `Idempotency-Replayed: true`; same key + different body is `409 IDEMPOTENCY_KEY_REUSE`; duplicate provider callbacks return `duplicate: true` with no repeated side effects. Only provider-reported success changes state; non-success statuses are logged `NO_OP`; duplicate/unknown transaction IDs are logged `200` no-ops; side effects happen only after commit.
- Take the `PAID_UNCONFIRMED` notice verbatim from `BUSINESS_RULES.md` BINV-010 / AC-UC-008-02 (`Ticket is not available anymore. Your money will be refunded in 48 hours.`) as a server-side constant — never paraphrase or store it as DB text.
- Do not add holds, capacity edits, cancellation/refunds, refund tracking/admin exception views, waitlist, seat numbers/classes, per-user limits, staff-created/amended bookings, Redis/caches, background jobs, email retry/outbox, TTL/audit collections, or other deferred MVP behavior. See `PRODUCT_DISCOVERY.md` and `SYSTEM_ARCHITECTURE.md` AD-006/AD-010.
- Ask for approval before architectural changes, new dependencies or framework setup, or destructive operations.

## Delivery
- Every implemented feature must map to approved acceptance criteria in `requirements/ACCEPTANCE_CRITERIA.md` and include focused tests; do not invent or test deferred behavior as implemented. Keep `REQUIREMENT_TRACEABILITY.md` current — traceability completeness is a milestone gate. `TEST_STRATEGY.md` is missing; task T-028 owns it.
- Keep responses and implementation plans concise.
