# PlayNight Starter

Open-source operating system starter kit for nightlife, hospitality, event, and service-industry teams.

PlayNight Starter helps small operators build structured workflows for staff tasks, guest membership, rewards, wallets, multilingual operations, and management dashboards.

## Why This Exists

Nightlife venues, small hospitality groups, event teams, and service operators often need operational software before they can justify enterprise platforms. This repository provides a practical, inspectable starter kit for building those workflows with a TypeScript monorepo.

## Who It Is For

- Nightclubs, music venues, festivals, lounges, and pop-up event teams
- Hospitality and service teams that need lightweight internal tools
- Builders creating staff, member, rewards, wallet, or multilingual operating systems
- Maintainers exploring Codex-assisted OSS workflows for issue triage, PR review, documentation, testing, release notes, and security review

## Core Features

- Console app starter for management dashboards and operational controls
- Staff app starter for tasks, check-ins, progress, and frontline workflows
- Member app starter for loyalty, wallet, rewards, and guest-facing experiences
- Shared UI, config, i18n, and hook packages
- Express + TypeScript API starter with health and webhook examples
- PostgreSQL schema starter for members, quests, point accounts, wallet accounts, and POS hooks
- English, Thai, and Chinese localization placeholders

## Architecture

```text
apps/
  console/       Management dashboard starter
  staff/         Staff workflow starter
  member/        Guest/member H5 starter
packages/
  ui/            Shared React UI components
  config/        Design tokens and product skins
  intl/          Locale dictionaries and i18n entrypoint
  hooks/         Shared product hooks
server/          Express + TypeScript API
infra/
  docker/        Local services
  sql/           Database schema starter
```

## Apps

- `apps/console`: management console for task orchestration, permissions, member views, and operations dashboards.
- `apps/staff`: staff-side workflows for check-in, tasks, contribution, and progress tracking.
- `apps/member`: lightweight member-facing H5/PWA surface for sign-up, check-in, wallet, levels, rewards, and guest loops.

## Packages

- `@playnight/ui`: shared HUD, quest card, leaderboard, and future component system.
- `@playnight/config`: design tokens and venue/event skin configuration.
- `@playnight/intl`: English, Thai, and Chinese translation dictionaries.
- `@playnight/hooks`: shared hooks for HUD, quest, and product state patterns.

## Server/API Overview

The API is an Express + TypeScript starter in `server/`.

Current endpoints:

- `GET /health`
- `POST /v1/hooks/pos/order-completed`
- `POST /v1/hooks/ticket/used`
- `GET /v1/members/:id`
- `GET /v1/quests`

The current API uses mock responses and schema placeholders. Production deployments should add authentication, tenant isolation, request validation, rate limiting, audit logs, and persistent storage before handling real customer data.

## Quick Start

Prerequisites:

- Node.js 18+
- pnpm 9+
- Docker Desktop, optional for local PostgreSQL

```bash
pnpm install
pnpm dev
```

Optional local database:

```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

Useful commands:

```bash
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm format
```

## Environment Variables

Use safe placeholders only. Do not commit `.env`, production secrets, customer data, private contracts, or generated secret files.

```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgres://postgres:postgres@localhost:5432/playnight
REDIS_URL=redis://localhost:6379
JWT_SECRET=replace-with-local-development-secret
X_API_KEYS=replace-with-local-development-api-keys
DEFAULT_LOCALE=th-TH
DEFAULT_CURRENCY=THB
```

Local helper scripts may generate `server/.env` for development. Review those files before running or sharing logs.

## Screenshots

Screenshots are not committed yet. Recommended placeholders:

- Console dashboard
- Staff task workflow
- Member wallet/rewards H5
- API health check

## Roadmap

See [ROADMAP.md](ROADMAP.md).

## Maintainer Workflows

- Use issues for bugs, feature requests, security-safe reports, and roadmap discussion.
- Use pull requests for all non-trivial changes.
- Keep changes small and reviewable.
- Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` before requesting review.
- Do not include secrets, customer data, production `.env` files, build output, or dependency folders.

## How Codex Can Support This OSS Project

Codex can help maintain this repository by assisting with:

- PR review and security-aware code review
- Issue classification and reproduction notes
- Test generation for API and UI flows
- Documentation updates and release notes
- Roadmap grooming and changelog drafting
- Refactoring suggestions that preserve the existing monorepo structure

API credits should be used for public OSS maintenance workflows, not private commercial workloads.

## License

MIT. See [LICENSE](LICENSE).

## Chinese Note

PlayNight Starter 是面向夜店、酒店服务、音乐节和活动团队的开源运营系统 starter kit。当前重点是公开 OSS 模板、维护者流程、文档完整度和安全合规，不应包装成已有大规模外部采用的项目。
