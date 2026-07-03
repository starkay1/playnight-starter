# Contributing

Thanks for improving PlayNight Starter. This project is intentionally scoped as an OSS starter kit for nightlife, hospitality, event, and service-industry teams.

## Issues

Open an issue before large changes. Include:

- Problem statement and user role affected
- Current behavior and expected behavior
- Reproduction steps, screenshots, or API examples when relevant
- Security impact, if any

Do not include secrets, private customer data, production logs with tokens, contracts, or personally sensitive information.

## Pull Requests

1. Fork the repository or create a branch from `main`.
2. Use focused branch names such as `docs/oss-cleanup`, `fix/member-wallet-state`, or `feat/staff-task-flow`.
3. Keep changes small enough to review.
4. Update docs when behavior changes.
5. Run verification before requesting review:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Commit Style

Use clear, conventional prefixes when practical:

- `docs: update maintainer guide`
- `fix: handle empty quest list`
- `feat: add staff task status model`
- `chore: update ci workflow`
- `test: add wallet transaction coverage`

## Code Guidelines

- Preserve the existing monorepo structure.
- Prefer TypeScript and small modules.
- Handle loading, empty, error, permission, and network-failure states in user-facing flows.
- Do not introduce large dependency upgrades without a clear reason.
- Do not commit `.env`, tokens, `node_modules`, build output, generated archives, customer data, or private contracts.

## Maintainer Review Checklist

- The change matches the project roadmap or an accepted issue.
- The behavior is documented and testable.
- Security boundaries are respected.
- CI passes or skipped checks are explained.
