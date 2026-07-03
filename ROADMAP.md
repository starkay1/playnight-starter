# Roadmap

## v0.1 Documentation & OSS Cleanup

- Replace placeholder or corrupted documentation with public OSS-ready docs.
- Add LICENSE, SECURITY, CONTRIBUTING, CHANGELOG, CODE_OF_CONDUCT, and AGENTS files.
- Add issue templates, PR template, and CI workflow.
- Remove tracked cache/build/dependency artifacts.
- Add OpenAI Codex for Open Source application notes.

## v0.2 Core API Stabilization

- Add request validation for webhook and member endpoints.
- Define tenant-aware domain models for members, quests, points, and wallets.
- Add API tests for health, quests, members, and hooks.
- Add error responses with consistent status codes.
- Document API authentication requirements.

## v0.3 Staff Workflow

- Define staff task lifecycle states.
- Add empty/loading/error states for staff workflows.
- Add role-aware UI examples for check-in, task completion, and contribution tracking.
- Add offline-friendly state handling guidance.
- Add test fixtures for staff tasks.

## v0.4 Member Wallet / Rewards

- Define wallet transaction and rewards safety rules.
- Add member wallet and rewards UI examples.
- Add idempotency guidance for earn, spend, refund, and rollback flows.
- Add tests for points and wallet state transitions.
- Document non-goals around real payments until security review is complete.

## v0.5 Security and Deployment

- Add authentication and authorization examples.
- Add tenant isolation guidance and migration checks.
- Add rate limiting and audit logging examples.
- Add deployment documentation for common platforms.
- Add security review checklist for production adoption.
- Prepare first GitHub release notes.
