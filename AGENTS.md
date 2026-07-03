# Agent Instructions

PlayNight Starter is an OSS starter kit for nightlife, hospitality, event, and service-industry operating systems.

## Project Structure

- `apps/console`: management dashboard starter
- `apps/staff`: staff workflow starter
- `apps/member`: member H5/PWA starter
- `packages/ui`: shared React UI components
- `packages/config`: design tokens and skins
- `packages/intl`: English, Thai, and Chinese dictionaries
- `packages/hooks`: shared product hooks
- `server`: Express + TypeScript API starter
- `infra/docker`: local service definitions
- `infra/sql`: database schema starter

## Startup and Verification

Use PowerShell-friendly commands on Windows:

```powershell
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Optional local services:

```powershell
docker compose -f infra/docker/docker-compose.yml up -d
```

## Editing Rules

- Read `package.json`, `README.md`, `src`, `infra`, and env-related files before modifying behavior.
- Preserve the monorepo layout and existing package boundaries.
- Prefer small, reviewable changes.
- Do not add large dependency upgrades unless required and documented.
- Handle loading, empty, error, permission, and network-failure states for user-facing UI changes.
- Keep documentation in English first; concise Chinese notes are acceptable when useful.

## Prohibited Changes

Agents must not commit:

- `.env`, `.env.production`, or generated secret files
- API keys, tokens, JWT secrets, database credentials, OAuth secrets
- `node_modules`, `.turbo`, `dist`, `build`, archives, or backups
- Real customer data, private contracts, invoices, or employee/personally sensitive records
- Private commercial implementation details that are not intended for OSS

## Security Rules

- Use placeholders for all secrets.
- If a possible secret is found, stop and document the path without copying the value.
- Recommend credential rotation when any real secret may have reached public history.
- Do not rewrite Git history automatically.

## Pull Request Output Format

Every agent-authored PR should include:

- Goal
- Files changed
- Key logic
- Commands run
- Verification result
- Risks and incomplete items

## No-Go Criteria

Do not recommend release or application submission if:

- Real secrets remain in the current tree.
- `node_modules`, `dist`, `.turbo`, or production backups are tracked.
- README license text conflicts with the repository license.
- CI cannot install or run basic checks and the reason is not documented.
